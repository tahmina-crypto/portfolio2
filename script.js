// HAMBURGER MENU
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU AFTER CLICKING A LINK
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// DARK / LIGHT MODE
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    themeBtn.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem("theme", isDark ? "dark" : "light");
});

// REMEMBER THE SELECTED THEME
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "☀️";
}

// CURRENT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();
    /* ===== TYPING ANIMATION ===== */

const typingText = document.getElementById("typing-text");

if (typingText) {
    const roles = [
        "CSE Student",
        "Frontend Developer",
        "Web Development Enthusiast"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        typingText.textContent = currentRole.substring(0, charIndex);

        if (!deleting && charIndex < currentRole.length) {
            charIndex++;
            setTimeout(typeEffect, 100);
        } else if (deleting && charIndex > 0) {
            charIndex--;
            setTimeout(typeEffect, 50);
        } else {
            deleting = !deleting;

            if (!deleting) {
                roleIndex = (roleIndex + 1) % roles.length;
            }

            setTimeout(typeEffect, 800);
        }
    }

    typeEffect();
}