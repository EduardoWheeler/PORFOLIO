const navLinks = document.getElementById("navLinks");

function show_menu() {
    if (!navLinks) return;
    navLinks.classList.add("is-open");
}

function hide_menu() {
    if (!navLinks) return;
    navLinks.classList.remove("is-open");
}

const showMenu = show_menu;
const hideMenu = hide_menu;

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        hide_menu();
    }
});
