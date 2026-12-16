// FOREST PORTFOLIO - interaksi ringan
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) setTimeout(() => loader.classList.add("hide"), 700);
});

// Reveal saat elemen masuk layar
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(el => revealObserver.observe(el));
} else { revealElements.forEach(el => el.classList.add("visible")); }

// Filter kategori karya
const filterButtons = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    workCards.forEach(card => {
      const show = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("hide", !show);
    });
  });
});

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    menuToggle.textContent = navMenu.classList.contains("open") ? "✕" : "☰";
  });
  navMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navMenu.classList.remove("open"); menuToggle.textContent = "☰";
  }));
}

// Cahaya cursor dan parallax hanya untuk perangkat dengan mouse
const cursorGlow = document.querySelector(".cursor-glow");
const hero = document.querySelector(".hero");
const heroBackground = document.querySelector(".hero-background");
const sunlight = document.querySelector(".sunlight");
if (window.matchMedia("(pointer: fine)").matches) {
  if (cursorGlow) document.addEventListener("mousemove", e => { cursorGlow.style.left = `${e.clientX}px`; cursorGlow.style.top = `${e.clientY}px`; });
  if (hero && heroBackground && sunlight) {
    hero.addEventListener("mousemove", e => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroBackground.style.transform = `scale(1.12) translate(${x * -12}px, ${y * -12}px)`;
      sunlight.style.translate = `${x * 20}px ${y * 15}px`;
    });
    hero.addEventListener("mouseleave", () => { heroBackground.style.transform = ""; sunlight.style.translate = ""; });
  }
}
