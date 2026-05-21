/* =========================
   DARK / LIGHT MODE
========================= */

const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click",()=>{

    if(document.body.classList.contains("dark")){

        document.body.classList.remove("dark");
        document.body.classList.add("light");

        toggleBtn.innerHTML = "🌙 Dark Mode";

    }else{

        document.body.classList.remove("light");
        document.body.classList.add("dark");

        toggleBtn.innerHTML = "☀️ Light Mode";

    }

});

/* =========================
   TYPING EFFECT
========================= */

const typing = document.getElementById("typing");

const words = [
    "Lash Tech",
    "Creative Designer",
    "Makeup Artist",
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function type(){

    const currentWord = words[wordIndex];

    if(!deleting){

        typing.textContent =
        currentWord.substring(0,charIndex++);

    }else{

        typing.textContent =
        currentWord.substring(0,charIndex--);

    }

    if(charIndex == currentWord.length + 1){

        deleting = true;

        setTimeout(type,1000);

        return;
    }

    if(charIndex == 0){

        deleting = false;

        wordIndex =
        (wordIndex + 1) % words.length;

    }

    setTimeout(type,deleting ? 50 : 100);

}

type();

/* =========================
   SCROLL ANIMATION
========================= */

const hiddenElements =
document.querySelectorAll(".hidden");

const observer =
new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach((el)=>{

    observer.observe(el);

});

/* =========================
   SKILL BAR ANIMATION
========================= */

const skillBars =
document.querySelectorAll(".skill-fill");

window.addEventListener("scroll",()=>{

    skillBars.forEach((bar)=>{

        const rect =
        bar.getBoundingClientRect();

        if(rect.top < window.innerHeight){

            bar.style.width =
            bar.dataset.width;

        }

    });

});
