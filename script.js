/* ==========================
MUSIC
========================== */

const music = document.getElementById("bgMusic");

/* ==========================
START JOURNEY
========================== */

function startJourney(){

music.play();

document.getElementById("page1").classList.add("hidden");
document.getElementById("page2").classList.remove("hidden");

}

/* ==========================
PASSWORD 1
========================== */

function password1(){

let pass = prompt("Enter Password");

if(pass === "angel"){

document.getElementById("page2").classList.add("hidden");
document.getElementById("page3").classList.remove("hidden");

typeWriter(
"type1",
"Happy Birthday Kaoutar 🎂✨\n\nYou are a wonderful friend and a truly special person.\nMay this year bring you happiness, success and unforgettable memories."
);

}else{

alert("Wrong Password");

}

}

/* ==========================
PASSWORD 2
========================== */

function password2(){

let pass = prompt("Enter Password");

if(pass === "kaoutar"){

document.getElementById("page3").classList.add("hidden");
document.getElementById("page4").classList.remove("hidden");

typeWriter(
"type2",
"🌟 Special Wish 🌟\n\nNever stop smiling.\nNever stop dreaming.\nMay every goal you pursue become reality.\nMay every day bring you closer to the future you deserve."
);

}else{

alert("Wrong Password");

}

}

/* ==========================
PASSWORD 3
========================== */

function password3(){

let pass = prompt("Enter Password");

if(pass === "Boogyman"){

document.getElementById("page4").classList.add("hidden");
document.getElementById("page5").classList.remove("hidden");
startCountdown();
typeWriter(
"finalMessage",
"🎉 Happy Birthday Kaoutar 🎉\n\nToday is all about celebrating you.\nThank you for being such a great friend.\nMay happiness fill your heart,\npeace fill your mind,\nand success follow you wherever you go.\n\nHave an amazing birthday and an even more amazing year ahead. 💖"
);

launchConfetti();
launchFireworks();

}else{

alert("Wrong Password");

}

}

/* ==========================
TYPE WRITER EFFECT
========================== */

function typeWriter(elementId,text){

let i = 0;

let speed = 35;

let element =
document.getElementById(elementId);

element.innerHTML = "";

function typing(){

if(i < text.length){

if(text.charAt(i) === '\n'){

element.innerHTML += "<br>";

}else{

element.innerHTML += text.charAt(i);

}

i++;

setTimeout(typing,speed);

}

}

typing();

}

/* ==========================
VIDEO MODAL
========================== */

function openVideo(){

document.getElementById(
"videoModal"
).style.display = "flex";

}

function closeVideo(){

document.getElementById(
"videoModal"
).style.display = "none";

}

/* ==========================
PARTICLE STARS
========================== */

const canvas =
document.getElementById("particles");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

let stars = [];

for(let i=0;i<120;i++){

stars.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

radius:Math.random()*2,

speed:Math.random()*0.5+0.2

});

}

function animateStars(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

ctx.fillStyle = "white";

stars.forEach(star=>{

ctx.beginPath();

ctx.arc(
star.x,
star.y,
star.radius,
0,
Math.PI*2
);

ctx.fill();

star.y += star.speed;

if(star.y > canvas.height){

star.y = 0;

star.x =
Math.random()*canvas.width;

}

});

requestAnimationFrame(
animateStars
);

}

animateStars();

/* ==========================
CONFETTI
========================== */

function launchConfetti(){

for(let i=0;i<100;i++){

let confetti =
document.createElement("div");

confetti.innerHTML = "🎉";

confetti.style.position =
"fixed";

confetti.style.left =
Math.random()*100 + "vw";

confetti.style.top =
"-50px";

confetti.style.fontSize =
(Math.random()*20+15)+"px";

confetti.style.zIndex =
9999;

document.body.appendChild(
confetti
);

let fall =
setInterval(()=>{

let currentTop =
parseFloat(
confetti.style.top
);

confetti.style.top =
(currentTop + 4) + "px";

if(currentTop >
window.innerHeight){

clearInterval(fall);

confetti.remove();

}

},20);

}

}

/* ==========================
RESIZE
========================== */

window.addEventListener(
"resize",
()=>{

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

}
);




/* ==========================
HEART GENERATOR
========================== */

setInterval(()=>{

let heart =
document.createElement("div");

heart.className =
"floating-heart";

heart.innerHTML = "💖";

heart.style.left =
Math.random()*100 + "vw";

heart.style.bottom = "0px";

document.body.appendChild(
heart
);

setTimeout(()=>{

heart.remove();

},8000);

},700);

/* ==========================
MUSIC CONTROL
========================== */

function toggleMusic(){

if(music.paused){

music.play();

}else{

music.pause();

}

}
    
    
    /* ==========================
FIREWORKS
========================== */

function launchFireworks(){

for(let i=0;i<30;i++){

let fire =
document.createElement("div");

fire.innerHTML = "🎆";

fire.style.position="fixed";

fire.style.left=
Math.random()*100+"vw";

fire.style.top=
Math.random()*100+"vh";

fire.style.fontSize=
(Math.random()*25+20)+"px";

fire.style.zIndex=9999;

document.body.appendChild(fire);

setTimeout(()=>{

fire.remove();

},2500);

}

}
    
    /* ==========================
ROSES
========================== */

setInterval(()=>{

let rose =
document.createElement("div");

rose.className="rose";

rose.innerHTML="🌹";

rose.style.left=
Math.random()*100+"vw";

document.body.appendChild(rose);

setTimeout(()=>{

rose.remove();

},10000);

},1200);
    
    
    
    
    
function startCountdown(){

let seconds = 30;

let countdown = setInterval(()=>{

let min = Math.floor(seconds/60);
let sec = seconds % 60;

document.getElementById("countdown").innerHTML =
String(min).padStart(2,'0')
+
" : "
+
String(sec).padStart(2,'0');

seconds--;

  if(seconds < 0){

clearInterval(countdown);

document.getElementById(
"countdown"
).innerHTML =
"🎉 Happy Birthday 🎉";

openVideo();

  }

},1000);

}
    
  