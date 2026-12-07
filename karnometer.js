console.log("karnometer js is alive!");
const minuteslabel = document.getElementById("minutes");
const secondslabel = document.getElementById("seconds");
const millisecondslabel = document.getElementById("milliseconds");
const recordlist = document.getElementById("record-list");
// ###############
const startbutton = document.getElementById("btnstart");
const stopbutton = document.getElementById("btnfinish");
const pausebutton = document.getElementById("btnpase");
const resetbutton = document.getElementById("btnreset");
// ######################btnreset
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let interval;
// ################
startbutton.addEventListener("click", startTimer);
pausebutton.addEventListener("click", pauseTimer);
resetbutton.addEventListener("click", resetTimer);
stopbutton.addEventListener("click", stopTimer);
//
function startTimer() {
 startbutton.disabled = true;
 updatetimer();
 interval = setInterval(updatetimer, 10);
 startbutton.disabled = true;
}
// #####

function pauseTimer() {
 clearInterval(interval);
 startbutton.disabled = false;
}
// #####
function resetTimer() {
 clearInterval(interval);
 resettimerdata();
 startbutton.disabled = false;
}
// #####
function stopTimer() {
 clearInterval(interval);
 addlaptoplist();
 resettimerdata();
 startbutton.disabled = false;
}

// #####
function updatetimer() {
 milliseconds++;
 if (milliseconds === 1000) {
  milliseconds = 0;
  seconds++;
  if (seconds === 60) {
   seconds = 0;
   minutes++;
  }
 }
 displaytimer();
}
// ######################
function displaytimer() {
 minuteslabel.textContent = padtime(minutes);
 secondslabel.textContent = padtime(seconds);
 millisecondslabel.textContent = padtime(milliseconds);
}
//
function padtime(time) {
 return time.toString().padStart(2, "0");
}
// $$$$$$$$$$$$$$$$$
function resettimerdata() {
 minutes = 0;
 milliseconds = 0;
 seconds = 0;
 displaytimer();
}
// ################پایان##
function addlaptoplist() {
 const li = document.createElement("li");
 li.innerHTML = ` <span>${padtime(minutes)}:${padtime(seconds)}:
 ${padtime(milliseconds)} </span>`;
 recordlist.appendChild(li);
}
