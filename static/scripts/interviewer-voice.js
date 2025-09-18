// function speak(text) {
//     const synth = window.speechSynthesis;
//     const utterance = new SpeechSynthesisUtterance(text);
//     utterance.lang = 'en-US';
//     synth.speak(utterance);
// }

// function startVoiceInput(callback) {
//     if (!('webkitSpeechRecognition' in window)) {
//         alert('Speech recognition not supported in this browser');
//         return;
//     }

//     const recognition = new webkitSpeechRecognition();
//     recognition.continuous = false;
//     recognition.interimResults = false;
//     recognition.lang = 'en-US';

//     recognition.start();

//     recognition.onresult = function (event) {
//         const transcript = event.results[0][0].transcript;
//         document.getElementById("textInput").value = transcript;
//         callback();
//     };

//     recognition.onerror = function (event) {
//         console.error('Voice recognition error:', event.error);
//     };
// }

// function getResponse() {
//     let userText = document.getElementById("textInput").value;
//     if (userText === "") return;

//     const userHtml = '<p class="userText"><span>' + userText + '</span></p>';
//     document.getElementById("chatbox").innerHTML += userHtml;
//     document.getElementById("textInput").value = "";

//     setTimeout(() => {
//         const botReply = getBotResponse(userText);
//         const botHtml = '<p class="botText"><span>' + botReply + '</span></p>';
//         document.getElementById("chatbox").innerHTML += botHtml;
//         speak(botReply);
//         document.getElementById("chatbox").scrollTop = document.getElementById("chatbox").scrollHeight;
//     }, 1000);
// }

// function sendButton() {
//     getResponse();
// }

// function voiceButton() {
//     startVoiceInput(getResponse);
// }

// function getBotResponse(input) {
//     input = input.toLowerCase();
//     if (input.includes("your name")) return "I'm your AI Interviewer";
//     if (input.includes("tell me about yourself")) return "I'm listening. Share your background, please.";
//     if (input.includes("strength")) return "Great! Can you give an example of it in real work?";
//     if (input.includes("bye")) return "Thanks for chatting! Goodbye!";
//     return "Could you please elaborate?";
// }
