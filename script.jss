
// ===================================
// PRATIMA MAJI — PORTFOLIO JAVASCRIPT
// ===================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#nav-menu a").forEach(link => {

    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });

});


// TYPING ANIMATION

const typingText = document.querySelector(".typing-text");

const words = [
    "IT Student",
    "Tech Explorer",
    "Problem Solver",
    "Machine Learning Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 55 : 100;

    if (!deleting && charIndex === currentWord.length) {

        speed = 1500;
        deleting = true;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;

    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// CLOSE MOBILE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", (event) => {

    if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navMenu.classList.remove("active");
    }

});