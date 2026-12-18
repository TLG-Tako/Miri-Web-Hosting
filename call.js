(() => {
  const byId = id => document.getElementById(id);
  const dialog = byId("voiceCall"), status = byId("voiceStatus"), start = byId("voiceStart");
  const mute = byId("voiceMute"), end = byId("voiceEnd"), log = byId("voiceLog");
  let active;

  function post(call, action, body, options = {}) {
    const headers = { "X-Miri-Voice": "1" };
    if (call.id) headers["X-Call-Id"] = call.id;
    if (action === "turn") {
      headers["Content-Type"] = "audio/webm";
      headers["X-Call-Turn"] = String(++call.sequence);
    }
    return apiFetch("/voice/" + action, { method: "POST", headers, body, ...options });
  }

  function caption(who, words) {
    const row = document.createElement("p"), label = document.createElement("strong");
    label.textContent = who;
    row.append(label, document.createTextNode(words));
    log.hidden = false;
    log.append(row);
    while (log.children.length > 8) log.firstChild.remove();
    log.scrollTop = log.scrollHeight;
  }

  function interrupt(call) {
    call.request?.abort();
    call.player?.stop();
    call.player = null;
  }

  function release() {
    const call = active;
    active = null;
    if (call) {
      clearInterval(call.timer);
      clearTimeout(call.idle);
      interrupt(call);
      if (call.recorder?.state === "recording") call.recorder.stop();
      call.stream?.getTracks().forEach(track => track.stop());
      call.context?.close().catch(() => {});
      if (call.id) post(call, "end", undefined, { keepalive:true }).catch(() => {});
    }
    start.hidden = start.disabled = false;
    mute.hidden = true;
    mute.textContent = "Mute mic";
    mute.setAttribute("aria-pressed","false");
    end.textContent = "Cancel";
    end.classList.remove("active");
    byId("voiceOrb").classList.remove("talking");
    log.replaceChildren();
    log.hidden = true;
    byId("voiceNotice").hidden = false;
  }

  function fail(message) {
    release();
    status.textContent = message;
  }

  async function submit(call, blob) {
    const request = call.request = new AbortController();
    const current = () => active === call && !request.signal.aborted;
    status.textContent = "Thinking…";
    try {
      const result = await post(call, "turn", blob, { signal: request.signal });
      if (!current()) return;
      if (result.ended) {
        clearInterval(call.timer);
        call.stream.getTracks().forEach(track => track.stop());
        mute.hidden = true;
      }
      caption("You", result.transcript);
      if (result.reply) caption("Miri", result.reply);
      if (!result.mp3) {
        if (result.ended) return fail(result.reply || "Miri left the call.");
        status.textContent = result.reply ? "Audio unavailable · See captions" : "Listening";
        return;
      }
      const bytes = Uint8Array.from(atob(result.mp3), c => c.charCodeAt(0));
      const buffer = await call.context.decodeAudioData(bytes.buffer);
      if (!current()) return;
      const player = call.player = call.context.createBufferSource();
      player.buffer = buffer;
      player.connect(call.context.destination);
      player.onended = () => {
        if (current() && call.player === player) {
          call.player = null;
          if (result.ended) return fail("Miri left the call.");
          status.textContent = call.muted ? "Mic muted" : "Listening";
          byId("voiceOrb").classList.remove("talking");
        }
      };
      status.textContent = "Miri is speaking";
      byId("voiceOrb").classList.add("talking");
      player.start();
    } catch (error) {
      if (!current()) return;
      if (call.stream.getTracks().every(track => track.readyState === "ended")) return fail("Miri left the call.");
      if ([401,403,409,429,503].includes(error.status)) return fail(error.message);
      status.textContent = "I missed that. Try again.";
    }
  }

  function listen(call) {
    const ctx = call.context;
    const source = ctx.createMediaStreamSource(call.stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    source.connect(analyser);
    // Keep the first syllable while the detector checks for sustained speech.
    const delayed = ctx.createDelay(1), output = ctx.createMediaStreamDestination();
    delayed.delayTime.value = 0.24;
    source.connect(delayed).connect(output);
    const samples = new Float32Array(analyser.fftSize);
    let onset = 0, last = 0, floor = 0.004;
    function resetIdle() {
      clearTimeout(call.idle);
      call.idle = setTimeout(() => { if (active === call) fail("Call ended after inactivity."); }, 540000);
    }
    resetIdle();
    call.timer = setInterval(() => {
      if (active !== call || call.muted) { onset = 0; return; }
      analyser.getFloatTimeDomainData(samples);
      let sum = 0;
      for (const v of samples) sum += v * v;
      const level = Math.sqrt(sum / samples.length);
      const now = performance.now();
      if (level > Math.max(call.player ? 0.036 : 0.014, floor * 3)) {
        last = now;
        if (!onset) onset = now;
      } else if (!call.recorder) {
        floor = floor * 0.97 + level * 0.03;
        onset = 0;
      }
      if (!call.recorder && onset && now - onset >= 150) {
        interrupt(call);
        const chunks = [];
        try {
          const recorder = call.recorder = new MediaRecorder(output.stream, {
            mimeType:"audio/webm;codecs=opus", audioBitsPerSecond:48000
          });
          recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
          recorder.onerror = () => { if (active === call) fail("Microphone recording failed."); };
          recorder.onstop = () => {
            if (active !== call || call.recorder !== recorder) return;
            call.recorder = null;
            if (!call.muted && chunks.length) submit(call, new Blob(chunks, {type:"audio/webm"}));
          };
          recorder.start();
          resetIdle();
          status.textContent = "Hearing you";
          byId("voiceOrb").classList.add("talking");
        } catch { fail("This browser could not record audio."); }
      }
      if (call.recorder?.state === "recording" && (now - last >= 800 || now - onset >= 28000)) {
        call.recorder.stop();
        onset = 0;
        byId("voiceOrb").classList.remove("talking");
      }
    }, 40);
  }

  start.onclick = async () => {
    if (active) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.AudioContext ||
        !window.MediaRecorder?.isTypeSupported("audio/webm;codecs=opus")) {
      return fail("Use a browser with WebM microphone recording, such as Chrome or Edge.");
    }
    const call = active = { sequence:0 };
    start.disabled = true;
    status.textContent = "Waiting for microphone access…";
    try {
      call.context = new AudioContext();
      await call.context.resume();
      if (active !== call) return;
      const stream = await navigator.mediaDevices.getUserMedia({
        audio:{ echoCancellation:true, noiseSuppression:true, autoGainControl:true }, video:false
      });
      if (active !== call) return stream.getTracks().forEach(t => t.stop());
      call.stream = stream;
      stream.getAudioTracks()[0].onended = () => { if (active === call) fail("Microphone disconnected."); };
      status.textContent = "Connecting…";
      const result = await post(call,"start",JSON.stringify({consent:true,memoryVersion:Number(byId("voiceNotice").dataset.memoryVersion)}));
      call.id = result.call;
      if (active !== call) return void post(call,"end").catch(() => {});
      if (!call.id) throw Error("Call unavailable.");
      start.hidden = byId("voiceNotice").hidden = true;
      mute.hidden = false;
      end.textContent = "End call";
      end.classList.add("active");
      status.textContent = "Listening";
      listen(call);
    } catch (error) {
      if (active === call) fail(error.name === "NotAllowedError" ? "Allow microphone access to call Miri." : error.message);
    }
  };
  mute.onclick = () => {
    if (!active?.stream) return;
    active.muted = !active.muted;
    active.stream.getAudioTracks().forEach(t => { t.enabled = !active.muted; });
    if (active.muted && active.recorder) {
      if (active.recorder.state === "recording") active.recorder.stop();
      active.recorder = null;
      byId("voiceOrb").classList.remove("talking");
    }
    mute.setAttribute("aria-pressed", String(active.muted));
    mute.textContent = active.muted ? "Unmute" : "Mute mic";
    status.textContent = active.muted ? "Mic muted" : "Listening";
  };
  byId("openCall").onclick = () => {
    status.textContent = "Speak in English. No wake word needed.";
    dialog.showModal();
  };
  end.onclick = () => { release(); dialog.close(); };
  dialog.onclose = release;
  window.addEventListener("pagehide", release);
})();
