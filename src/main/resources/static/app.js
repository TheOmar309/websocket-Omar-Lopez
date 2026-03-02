let ws, currentUser;

function connect() {
    ws = new WebSocket("ws://localhost:8080/hello");

    ws.onmessage = function (e) {
        console.log(e);
        printMessage(e.data);
    };

    document.getElementById("connectButton").disabled = true;
    document.getElementById("connectButton").innerHTML = "Conectado";
    document.getElementById("name").disabled = true;
    currentUser = document.getElementById("name").value;
}

function printMessage(data) {
    let messages = document.getElementById("messages");
    let messageData = JSON.parse(data);
    let newMessage = document.createElement("div");
    newMessage.className = "incoming-message";
    newMessage.innerHTML = "<b>" + messageData.name + "</b>: " + messageData.message;
    messages.appendChild(newMessage);
}

function sendToGroupChat() {
    if (ws == undefined) return;
    let messageText = document.getElementById("message").value;
    document.getElementById("message").value = "";
    let name = document.getElementById("name").value;

    let messageObject = {
        name: name,
        message: messageText,
    };

    let messages = document.getElementById("messages");
    let newMessage = document.createElement("div");
    newMessage.innerHTML = messageText + " :<b>" + currentUser + "</b>";
    newMessage.className = "outgoing-message";
    messages.appendChild(newMessage);

    ws.send(JSON.stringify(messageObject));
}