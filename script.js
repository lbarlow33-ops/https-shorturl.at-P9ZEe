
/* =================================
   SPACE EXPLORER
   JAVASCRIPT
================================= */

// CREATE TWINKLING STARS

const starBackground = document.querySelector(".stars");

for (let i = 0; i < 120; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDelay = Math.random() * 4 + "s";

    starBackground.appendChild(star);
}


// NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(3, 5, 17, 0.95)";
        navbar.style.boxShadow = "0 5px 25px rgba(0,0,0,0.3)";

    } else {

        navbar.style.background = "rgba(3, 5, 17, 0.55)";
        navbar.style.boxShadow = "none";

    }

});


// PROJECT CARD ANIMATIONS

const projectCards = document.querySelectorAll(".project-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

projectCards.forEach((card) => {

    card.classList.add("reveal");

    observer.observe(card);

});


// AUTOMATIC COPYRIGHT YEAR

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.textContent =
        "© " + new Date().getFullYear() +
        " SPACE EXPLORER | MADE BY LUKE BARLOW";

}


// CONSOLE MESSAGE

console.log("🚀 SPACE EXPLORER LOADED!");
console.log("🌌 Welcome to the universe!");

