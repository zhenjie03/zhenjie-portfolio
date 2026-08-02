// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Sticky navbar background on scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

// Typewriter effect for hero role
const roles = [
  "Embedded Software Engineer",
  "IoT Developer",
  "Full-Stack Web Developer",
  "Firmware & FOTA Specialist",
  "CCNA & AWS Certified",
];
const typewriteEl = document.getElementById("typewrite");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function tickTypewriter() {
  const current = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    typewriteEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(tickTypewriter, 1400);
      return;
    }
  } else {
    charIndex--;
    typewriteEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(tickTypewriter, deleting ? 40 : 80);
}
tickTypewriter();

// Scroll reveal animations
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => observer.observe(el));
