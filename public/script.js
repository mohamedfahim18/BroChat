
const chat=document.getElementById("chat");
const form=document.getElementById("chat-form");
const messageInput=document.getElementById("message");
const sendButton=document.getElementById("send");

const conversationId=crypto.randomUUID();

function addMessage(text,type){
    const message=document.createElement("div");
    message.className=`message ${type}`;
    message.textContent=text;
    chat.appendChild(message);
    chat.scrollTop=chat.scrollHeight;
}

form.addEventListener("submit",async(event)=>{
    event.preventDefault();

    const message=messageInput.value.trim();

    if(!message)return;

    addMessage(message,"user");
    messageInput.value="";
    sendButton.disabled=true;
    sendButton.textContent="...";

    try{
        const response=await fetch("/api/chat",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                conversationId,
                message
            })
        });

        const data=await response.json();

        if(!response.ok){
            throw new Error(data.error||"Something went wrong.");
        }

        addMessage(data.reply,"bot");

    }catch(error){
        addMessage("Error: "+error.message,"bot");
    }

    sendButton.disabled=false;
    sendButton.textContent="Send";
    messageInput.focus();
});
