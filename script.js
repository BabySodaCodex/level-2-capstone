const proxyUrl = "https://proxy-key-jb8k.onrender.com/chat";

const systemPrompt = '

'

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-button");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");


function addMessage(who,text) {
    const bubble =document.createElement("p");
    bubble.textContent = text;
    if (who === "you") {
        bubble.className = 
    "ml-auto w-fit max-w-[80%] bg-teal-600 text white rounded-lg px-3 py-2 text-sm";
} else {
    bubble.className = 
    "mr-auto w-fit max-w-[80%] bg-stone-200 text stone-600 rounded-lg px-3 py-2 text-sm";
}

messages.appendChild(bubble);

}

async function askUs() {
    const question = questionBox.ariaValueMax.trim();
    if(question === "") {
        statusText.textContent = "Type a question first ...";
        return;

    }
    addMessage("you", question);

    questionBox.textContent = "",
    statusText.textContent = "Thinking ....";

    try{
    const response = await fetch (proxyUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"

        },

    })

    const data = await response.json();
    console.log(data);

    if(!response.ok){
        statusText.textContent = 'Something went wrong: ${response.error}';
        return;
    }

    statusText.textContent = "";
    addMessage("bot", data.reply);

} catch ( error) {
    statusText.Content = " our studio is heler is not here rn";

}

}
askButton.addEventListener("click",)
