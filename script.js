const countdownEl=document.getElementById("countdown");
const intro=document.getElementById("intro");
const main=document.getElementById("mainContent");
const btn=document.getElementById("btn");
const music=document.getElementById("bgMusic");
const giftSlide=document.getElementById("giftSlide");
const closeSlide=document.getElementById("closeSlide");

let count=3;

const timer=setInterval(()=>{
  count--;
  if(count>0){
    countdownEl.textContent=count;
  }else{
    clearInterval(timer);
    intro.style.display="none";
    main.classList.remove("hidden");
    music.play();
  }
},1000);

btn.addEventListener("click",()=>{
  giftSlide.classList.add("active");
  createConfetti();
  createHearts();
});

closeSlide.addEventListener("click",()=>{
  giftSlide.classList.remove("active");
});

function createConfetti(){
  for(let i=0;i<150;i++){
    let c=document.createElement("div");
    c.style.position="absolute";
    c.style.width="8px";
    c.style.height="8px";
    c.style.backgroundColor=
      "hsl("+Math.random()*360+",100%,50%)";
    c.style.top="-10px";
    c.style.left=Math.random()*100+"vw";
    c.style.animation=
      "fall "+(Math.random()*3+2)+"s linear forwards";
    document.body.appendChild(c);
    setTimeout(()=>c.remove(),5000);
  }
}

function createHearts(){
  setInterval(()=>{
    let heart=document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML="❤️";
    heart.style.left=Math.random()*100+"vw";
    heart.style.animationDuration=(Math.random()*4+4)+"s";
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),8000);
  },300);
}