const btn=document.getElementById("openBtn");

const card=document.getElementById("card");

const scene=document.getElementById("loveScene");

const text=document.querySelector(".textBox");

const typing=document.getElementById("typing");

const loading=document.getElementById("loading");
const loadingText=document.getElementById("loadingText");

btn.onclick=function(){

card.style.transform="scale(18)";
card.style.opacity="0";

setTimeout(()=>{

card.style.display="none";

loading.style.display="flex";

startLoading();

},900);

};

const message=`สุขสันต์ครบรอบ 1 เดือนนะ ❤️

ขอบคุณที่เข้ามาในชีวิตเรา

เรารู้สึกโชคดีมากตั้งแต่มีแกเข้ามาในชีวิตขอบคุณที่ให้อะไรครั้งแรกที่เราไม่เคยได้ใจากใครเลยขอบคุณที่คอยซัพพอร์ตเรื่องต่างๆและเราก็อยากให้แกอยูกับเราไปนานๆๆแสนนาน
และขอโทษในบางเรื่องที่เราทำตัวไม่ดีใส่แกหริอทำให้แกรู้สึกไม่สบายใจเราตั้งใจจะเป็นแฟนที่ดีสำหรับแกเสมอ รักเอินนะจู้ปๆๆ`;

let i=0;

function type(){

if(i<message.length){

typing.innerHTML+=message.charAt(i);

i++;

setTimeout(type,40);

}

}

/* ===============================
      HEART ANIMATION
================================*/

const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

function resize(){

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

}

resize();

window.addEventListener("resize",resize);

let t=0;

function drawHeart(){

ctx.clearRect(0,0,canvas.width,canvas.height);

const cx=canvas.width/2;
const cy=canvas.height/2-30;

ctx.font="16px Arial";

for(let i=0;i<280;i++){

let a=i*0.22+t;

let x=16*Math.pow(Math.sin(a),3);

let y=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);

x*=18;
y*=-18;

ctx.save();

ctx.translate(cx+x,cy+y);

ctx.rotate(a);

ctx.fillStyle="#ff77aa";

ctx.fillText("รักเอินที่สุดด ",0,0);

ctx.restore();

}

t+=0.01;

requestAnimationFrame(drawHeart);

}

drawHeart();
/* -----------------------------
      ดาวระยิบระยับ
------------------------------*/

for(let i=0;i<120;i++){

    let s=document.createElement("div");

    s.className="star";

    s.style.left=Math.random()*100+"vw";

    s.style.top=Math.random()*100+"vh";

    s.style.animationDelay=Math.random()*3+"s";

    document.body.appendChild(s);

}

/* -----------------------------
      หัวใจลอย
------------------------------*/

function createHeart(){

    const h=document.createElement("div");

    h.className="floating-heart";

    h.innerHTML="🌻";

    h.style.left=Math.random()*100+"vw";

    h.style.bottom="-40px";

    h.style.animationDuration=(5+Math.random()*4)+"s";

    document.body.appendChild(h);

    setTimeout(()=>{

        h.remove();

    },9000);

}

setInterval(createHeart,450);

const lines=[



];

let current=0;

function startLoading(){

loadingText.innerHTML="";

nextLine();

}

function nextLine(){

if(current<lines.length){

loadingText.innerHTML+=lines[current]+"<br>";

current++;

setTimeout(nextLine,800);

}else{

setTimeout(()=>{

loading.style.display="none";

scene.style.display="flex";

text.style.opacity="1";

type();

},800);

}

}