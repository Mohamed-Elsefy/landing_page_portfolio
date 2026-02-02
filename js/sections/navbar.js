// js/sections/navbar.js

export function initNavbar() {
    const toggleBtn = document.getElementById("navbar__toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".navbar__link");

    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener("click", () => {
        navMenu.classList.toggle("show-menu");
    })

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("show-menu");
        })
    })
}