// 1. Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Open and close the mobile menu
const menuBtn = document.querySelector(".menu-btn");
const links = document.getElementById("links");

menuBtn.addEventListener("click", () => {
  const isOpen = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// 3. Close the menu after clicking a link
links.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    links.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});