const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const closeBtn = document.getElementById("closeBtn");

// OPEN MENU
menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
});

// CLOSE MENU (X button)
closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
});

// CLOSE when clicking outside content
mobileMenu.addEventListener("click", (e) => {
    if (e.target === mobileMenu) {
        mobileMenu.classList.remove("active");
    }
});