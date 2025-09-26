let prompt=document.querySelector("#prompt")
let container=document.querySelector(".container")
let btn=document.querySelector("#btn")
let chatContainer=document.querySelector(".chat-container")
let userMessage=null;
let Api_url="https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyB3519qhZtvzV2ZHRDbo_CU6VSF09iIaIE"
function createChatBox(html,className){
  let div=document.createElement("div")
  div.classList.add(className)
  div.innerHTML=html
  return div

} 
async function getApiResponse(aiChatBox){
  let textElement = aiChatBox.querySelector(".text");
  try {
    let response = await fetch(Api_url, {
      method: "POST",
      headers: { "content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          { "role": "user", "parts": [{ "text": userMessage }] }
        ]
      })
    });
    let data = await response.json();
    let apiResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    // Only show answer in chat, never in input
    textElement.innerText = apiResponse || "Sorry, no answer received.";
    // Scroll chat to bottom after answer
    setTimeout(() => {
      chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });
    }, 100);
  } catch (error) {
    textElement.innerText = "Error: Unable to connect to AI service.";
    console.log(error);
    setTimeout(() => {
      chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });
    }, 100);
  } finally {
    aiChatBox.querySelector(".loading").style.display = "none";
  }
}
// here we create ai chatbot****

function showLoading(){
  let html=`<div class="img">
      <img src="chatbot.png" alt="" width="50">
    </div>
      <p class="text"></p>
       <img class="loading" src="loading.gif" alt="loading" height="50">`
      let aiChatBox=createChatBox(html,"ai-chat-box")
      chatContainer.appendChild(aiChatBox)
      getApiResponse(aiChatBox)
}


btn.addEventListener('click',() =>{
userMessage=prompt.value;
if(userMessage==""){
container.style.display="flex"
}else {
  container.style.display="none"
}
if(!userMessage) return;
let html=`<div class="img">
      <img src="user.png" alt="" width="50">
    </div>

    <p class="text"></p>`;
    let userChatBox=createChatBox(html,"user-chat-box")
    userChatBox.querySelector(".text").innerText=userMessage
    chatContainer.appendChild(userChatBox)
    prompt.value=""

    /* SCROOL*/

    
    setTimeout(showLoading,2000)

})
