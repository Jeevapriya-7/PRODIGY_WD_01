// Navbar color change on scroll
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Scroll animation
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  let triggerBottom = window.innerHeight * 0.8;

  sections.forEach(sec => {
    let secTop = sec.getBoundingClientRect().top;

    if (secTop < triggerBottom) {
      sec.classList.add("fade", "show");
    }
  });
});