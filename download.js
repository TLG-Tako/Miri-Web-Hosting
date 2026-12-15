hydrateShell();
loadApkMeta();

async function loadApkMeta(){
  const metaEl = document.getElementById("apkMeta");

  try{
    const res = await fetch("/downloads/miri.apk", { method: "HEAD" });
    if(!res.ok){
      document.querySelector(".download-btn").removeAttribute("href");
      metaEl.textContent = "The download is currently unavailable. Please try again later.";
      return;
    }
    const bytes = Number(res.headers.get("content-length"));
    const sizeText = bytes ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : null;
    metaEl.textContent = sizeText
      ? `Android 8.0 (Oreo) or newer · ${sizeText}`
      : "Android 8.0 (Oreo) or newer";
  }catch{
    // Keep the static fallback text already in the page.
  }
}
