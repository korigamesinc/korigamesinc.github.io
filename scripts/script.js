const year = document.getElementById("year");
if (year) {
  year.textContent = `© ${new Date().getFullYear()} Kori Games Inc. All rights reserved.`;
}

const menuButton = document.querySelector(".menu-button");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}