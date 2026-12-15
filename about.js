const samples = [
  ["I finally passed!", "Driving test? Look at you. How did the parallel parking go?"],
  ["One more game?", "You said that three games ago. I admire the consistency."],
  ["Interview tomorrow. Slightly terrified.", "Fair. Want to practise the first question or just be terrified together for a minute?"]
];
const switches = document.querySelectorAll(".switches button");
switches.forEach((button, index) => {
  button.addEventListener("click", () => {
    switches.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    document.getElementById("question").textContent = samples[index][0];
    document.getElementById("answer").textContent = samples[index][1];
  });
});
document.getElementById("invite").href = BOT_INVITE_URL;
const viewer = document.getElementById("imageModal");
const enlarged = document.getElementById("modalImage");
document.getElementById("closeImageModal").onclick = () => viewer.close();
viewer.onclick = event => {
  if(event.target === viewer) viewer.close();
};
viewer.onclose = () => enlarged.removeAttribute("src");

async function initAbout(){
  const [{ user }, allowed] = await Promise.all([hydrateShell(), requirePageAccess("about")]);
  if(!allowed) return;
  refreshProfile();
  if(user) setupTimeline();
  else if(location.hash === "#memories"){
    const panel = document.querySelector("#memories");
    panel.hidden = false;
    panel.open = true;
    panel.querySelector("p").textContent = "Sign in with Discord to view your saved memories.";
    panel.scrollIntoView();
  }
  const config = await apiFetch("/web-config/public").catch(() => null);
  const about = config?.about || {};
  const fields = {
    aboutTitle: about.title || "About Miri",
    aboutSubtitle: about.subtitle || "I’m usually listening before I jump in.",
    aboutBody: about.body || "Tell me how the interview went, ask me to remind you about something, or bring me into your Discord server to help welcome new people."
  };
  for(const [id, value] of Object.entries(fields)){
    document.getElementById(id).textContent = value;
  }
  const grid = document.getElementById("photoGrid");
  for(const photo of Array.isArray(about.images) ? about.images : []){
    if(!photo?.dataUrl) continue;
    const button = document.createElement("button");
    const image = new Image();
    image.src = photo.dataUrl;
    image.alt = photo.alt || photo.name || "Miri";
    button.setAttribute("aria-label", "Enlarge " + image.alt);
    button.append(image);
    button.onclick = () => {
      enlarged.src = image.src;
      enlarged.alt = image.alt;
      viewer.showModal();
    };
    grid.append(button);
  }
  document.querySelector(".profile").hidden = false;
  if(location.hash === "#about") document.querySelector("#about").scrollIntoView();
  renderList("capabilities", about, "What can Miri do?", [
    "Keep track of conversation context and set reminders.",
    "Welcome members, assign roles and help moderate your server."
  ]);
  renderList("benefits", about, "How do I get started?", [
    "Try Chat or add Miri to a Discord server you manage.",
    "Open Menu and choose Customization to adjust your server settings."
  ]);
}

function renderList(key, about, title, fallback){
  const heading = document.getElementById(key + "Title");
  const list = document.getElementById(key + "List");
  const items = Array.isArray(about[key]) ? about[key].filter(Boolean) : fallback;
  heading.parentElement.hidden = !items.length;
  heading.textContent = about[key + "Title"] || title;
  for(const text of items){
    const li = document.createElement("li");
    li.textContent = text;
    list.append(li);
  }
}
initAbout();

async function refreshProfile(){
  const badge = document.getElementById("mood");
  const bio = document.getElementById("biography");
  const profile = await apiFetch("/companion/profile").catch(() => null);
  badge.hidden = !profile?.mood;
  badge.textContent = profile?.mood ? "Right now I’m feeling " + profile.mood + "." : "";
  document.body.dataset.mood = profile?.mood || "";
  bio.hidden = !profile?.biography;
  bio.textContent = profile?.biography || "";
  setTimeout(() => {
    if(document.hidden) document.addEventListener("visibilitychange", refreshProfile, {once:true});
    else refreshProfile();
  }, 300000);
}

function setupTimeline(){
  const panel = document.getElementById("memories");
  const timeline = document.getElementById("timeline");
  const status = document.getElementById("memoryStatus");
  let request = 0;
  panel.hidden = false;
  if(location.hash === "#memories"){
    panel.open = true;
    panel.scrollIntoView();
  }
  function clear(){
    request++;
    timeline.replaceChildren();
    status.textContent = "";
  }
  window.addEventListener("pagehide", () => {
    panel.open = false;
    clear();
  });
  window.addEventListener("storage", event => {
    if(event.key === "miri_token" || event.key === null){
      panel.hidden = true;
      clear();
    }
  });
  panel.addEventListener("toggle", async () => {
    clear();
    if(!panel.open || panel.hidden) return;
    const current = request;
    status.textContent = "Looking back…";
    try {
      const { memories } = await apiFetch("/companion/memories", {cache:"no-store"});
      if(current !== request || !panel.open) return;
      status.textContent = memories.length ? "" : "No saved DM memories to show yet.";
      for(const item of memories){
        const entry = document.createElement("li");
        const date = document.createElement("time");
        date.dateTime = item.createdAt;
        date.textContent = new Date(item.createdAt).toLocaleDateString(undefined, {
          day:"numeric", month:"short", year:"numeric"
        }) + " · " + item.type;
        const note = document.createElement("p");
        note.textContent = item.text;
        entry.append(date, note);
        timeline.append(entry);
      }
    } catch {
      if(current === request) status.textContent = "I couldn’t load your memories. Close and reopen to retry.";
    }
  });
}
