const form = document.querySelector("#schedule");
const note = document.querySelector("#note");
const when = document.querySelector("#when");
const submit = form.querySelector('[type="submit"]');
const notice = document.querySelector("#notice");
const queue = document.querySelector("#queue");
const queueStatus = document.querySelector("#queueStatus");
const refresh = document.querySelector("#refresh");
const endpoint = "/companion/reminders";

function localTime(delay){
  const date = new Date(Date.now() + delay * 60000);
  return new Date(date.getTime() - date.getTimezoneOffset()*60000).toISOString().slice(0,16);
}
function readable(time){
  return new Date(time).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"});
}
async function loadQueue(){
  refresh.disabled = true;
  queue.replaceChildren();
  queueStatus.textContent = "Checking reminders…";
  try{
    const data = await apiFetch(endpoint,{cache:"no-store"});
    const message = data.reminders.length ? (data.more ? "Showing the next ten reminders." : "Scheduled for Discord DM delivery.") : "No upcoming reminders.";
    queueStatus.textContent = (data.online ? "" : "Database offline. Only local reminders are visible. ") + message;
    for(const entry of data.reminders){
      const item = document.createElement("li");
      const time = document.createElement("time");
      time.dateTime = entry.dueAt;
      time.textContent = readable(entry.dueAt);
      item.append(time,document.createTextNode(entry.text));
      queue.append(item);
    }
  }catch(error){queueStatus.textContent = "Couldn’t load reminders. " + error.message;}
  finally{refresh.disabled = false;}
}
form.onsubmit = async event => {
  event.preventDefault();
  if(submit.disabled) return;
  const date = new Date(when.value);
  if(!note.value.trim() || !(date > new Date())){
    notice.textContent = "Enter a reminder and choose a future time.";
    return;
  }
  submit.disabled = true;
  notice.textContent = "Scheduling…";
  try{
    const saved = await apiFetch(endpoint,{method:"POST",body:JSON.stringify({text:note.value.trim(),when:date.toISOString()})});
    notice.textContent = "Scheduled for " + readable(saved.dueAt) + "." + (saved.persistent ? "" : " Temporary only. A restart may clear this reminder.");
    form.reset();
    await loadQueue();
  }catch(error){notice.textContent = "Couldn’t confirm scheduling. Check the queue before retrying. " + error.message;}
  finally{submit.disabled = false;}
};
async function bootReminders(){
  const { user } = await hydrateShell();
  if(!await requirePageAccess("reminders")) return;
  document.querySelector("#zone").textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
  for(const button of form.querySelectorAll("[data-delay]")){
    button.onclick = () => { when.value = localTime(Number(button.dataset.delay)); };
  }
  if(!user){
    queueStatus.textContent = "Sign in to schedule and view your reminders.";
    submit.disabled = false;
    submit.type = "button";
    submit.textContent = "Login with Discord";
    submit.onclick = login;
    return;
  }
  submit.disabled = false;
  refresh.onclick = loadQueue;
  await loadQueue();
}
window.addEventListener("storage",event => {if(!event.key || event.key === "miri_token") location.reload();});
bootReminders();
