const chatMessages = document.getElementById("chatMessages");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const clearChat = document.getElementById("clearChat");
const chatState = document.getElementById("chatState");
const starters = document.getElementById("starters");
const transcript = [];
let currentUser = null;
let sending = false;

async function bootChat(){
  const shell = await hydrateShell();
  if(!await requirePageAccess("chat")) return;
  currentUser = shell.user;
  document.getElementById("openCall").hidden = !currentUser;
  chatState.textContent = currentUser ? "Ready" : "Sign in to chat";
  sendButton.disabled = false;
  if(!currentUser){
    sendButton.textContent = "Login with Discord";
    sendButton.onclick = login;
    messageInput.hidden = starters.hidden = clearChat.hidden = true;
    return;
  }
  starters.querySelectorAll("button").forEach(button => {
    button.onclick = () => {
      messageInput.value = button.textContent;
      messageInput.focus();
    };
  });
  clearChat.onclick = () => {
    transcript.length = 0;
    chatMessages.replaceChildren();
    starters.hidden = false;
    chatState.textContent = "Chat cleared";
  };
  sendButton.onclick = sendMessage;
  messageInput.addEventListener("keydown", event => {
    if(event.key === "Enter" && !event.isComposing) sendMessage();
  });
}
async function sendMessage(){
  const message = messageInput.value.trim();
  if(!message || sending || !currentUser) return;
  sending = sendButton.disabled = clearChat.disabled = true;
  starters.hidden = true;
  messageInput.value = "";
  chatState.textContent = "Thinking…";
  const outgoing = addMessage("user",message);
  try{
    const data = await apiFetch("/chat", {
      method:"POST",
      body:JSON.stringify({message,conversationHistory:transcript})
    });
    if(typeof data.response !== "string" || !data.response.trim()) throw Error("Miri didn’t return a reply.");
    addMessage("bot",data.response);
    transcript.push({authorId:currentUser.id,author:currentUser.username,content:message},
      {authorId:"1445389657272746127",author:"Miri",content:data.response});
    if(transcript.length > 12) transcript.splice(0,transcript.length - 12);
    chatState.textContent = "Ready";
  }catch(error){
    outgoing.remove();
    messageInput.value = message + (messageInput.value ? " " + messageInput.value : "");
    chatState.textContent = error.message || "Couldn’t send. Try again.";
  }finally{
    sending = sendButton.disabled = clearChat.disabled = false;
    messageInput.focus();
  }
}
function addMessage(type,text){
  const div = document.createElement("div");
  div.className = "message " + type + "-message";
  div.textContent = text;
  chatMessages.append(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return div;
}
window.addEventListener("storage",event => {if(!event.key || event.key === "miri_token") location.reload();});
bootChat();
