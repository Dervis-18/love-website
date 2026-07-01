const no=document.getElementById("no");
const yes=document.getElementById("yes");
const popup=document.getElementById("popup");

function moveButton(){

const x=Math.random()*(window.innerWidth-150);
const y=Math.random()*(window.innerHeight-80);

no.style.left=x+"px";
no.style.top=y+"px";

}

no.addEventListener("mouseover",moveButton);
no.addEventListener("click",moveButton);

yes.onclick=function(){

popup.classList.add("show");

confetti();

}

function confetti(){

for(let i=0;i<200;i++){

let heart=document.createElement("div");

heart.innerHTML="💖";

heart.className="heart";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animationDuration=(4+Math.random()*4)+"s";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},7000);

}

}

for(let i=0;i<80;i++){

let heart=document.createElement("div");

heart.innerHTML="❤";

heart.className="heart";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(5+Math.random()*8)+"s";

heart.style.fontSize=(15+Math.random()*20)+"px";

document.querySelector(".hearts").appendChild(heart);

}