function sendMsg() {
  let msg = document.getElementById("msg").value;

  if(msg.trim() === "") return;

  let div = document.createElement("div");
  div.innerText = msg;

  document.getElementById("messages").appendChild(div);

  document.getElementById("msg").value = "";
}