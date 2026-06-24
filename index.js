const mobileNavButton = document.getElementById("mobileNavButton");
const mobileNav = document.getElementById("mobileNav");
const mobileNavClose = document.getElementById("mobileNavClose");



mobileNavButton.addEventListener("click", () => {
    mobileNav.classList.remove("translate-x-full");
});

mobileNavClose.addEventListener("click", () => {
    mobileNav.classList.add("translate-x-full");
});