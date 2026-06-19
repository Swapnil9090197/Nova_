// Siri configuration
var SiriWave = new SiriWave({
  container: document.getElementById("siri-container"),
  width: 800,
  height: 200,
  style: "ios9",
  amplitude: "1",
  speed: "0.30",
  autostart: true
});


$("#MicBtn").click(function () {
  eel.playAssistantsound()
  $("#oval").attr("hidden",true);
  $("#Siriwave").attr("hidden",false);
  eel.allCommands()()

 });

 $("#chatbox").keyup(function () {
  let message = $("#chatbox").val();
  ShowHideButton(message)

});

// send button event handler
$("#SendBtn").click(function () {
  eel.playAssistantsound()
  let message = $("#chatbox").val()
  $("#oval").attr("hidden",true);
  $("#Siriwave").attr("hidden",false);
  PlayAssistant(message)

});



// to play assisatnt 
function PlayAssistant(message) {

if (message != "") {

    $("#Oval").attr("hidden", true);
    $("#SiriWave").attr("hidden", false);
    eel.allCommands(message);
    $("#chatbox").val("")
    $("#MicBtn").attr('hidden', false);
    $("#SendBtn").attr('hidden', true);

}

}

// toogle fucntion to hide and display mic and send button 
function ShowHideButton(message) {
if (message.length == 0) {
    $("#MicBtn").attr('hidden', false);
    $("#SendBtn").attr('hidden', true);
}
else {
    $("#MicBtn").attr('hidden', true);
    $("#SendBtn").attr('hidden', false);
}
}

// key up event handler on text box
$("#chatbox").keyup(function () {

let message = $("#chatbox").val();
ShowHideButton(message)

});

// send button event handler
$("#SendBtn").click(function () {

let message = $("#chatbox").val()
PlayAssistant(message)

});


// enter press event handler on chat box
$("#chatbox").keypress(function (e) {
key = e.which;
if (key == 13) {
    let message = $("#chatbox").val()
    PlayAssistant(message)
}
});


