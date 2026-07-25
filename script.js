script.js
// ==============================
// THE SCOOP CLUB
// script.js
// ==============================

// Барлық сілтемелерге тегіс жылжу (Smooth Scroll)

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener('click', function(e){

e.preventDefault();

document.querySelector(this.getAttribute('href')).scrollIntoView({

behavior:'smooth'

});

});

});

// ==============================
// Scroll кезінде Header көлеңкесі
// ==============================

window.addEventListener("scroll",function(){

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.boxShadow="0 10px 25px rgba(0,0,0,.25)";

}

else{

header.style.boxShadow="0 5px 20px rgba(0,0,0,.15)";

}

});

// ==============================
// Карточкаларға Fade Animation
// ==============================

const cards=document.querySelectorAll(".leader-card,.video-card,.timeline-item");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0px)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(40px)";

card.style.transition=".8s";

observer.observe(card);

});

// ==============================
// Галерея суреттерін үлкейту
// ==============================

document.querySelectorAll(".gallery img").forEach(img=>{

img.addEventListener("click",()=>{

window.open(img.src,"_blank");

});

});

// ==============================
// Footer жылы автоматты түрде өзгереді
// ==============================

const footer=document.querySelector("footer");

footer.innerHTML=`
<p>
© ${new Date().getFullYear()} THE SCOOP CLUB Journalism Club
<br>
«Әр жаңалықтың артындағы шындықты іздейміз.»
</p>
`;