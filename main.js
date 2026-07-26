/* ========= LOADER ========= */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (!loader) return;
  loader.style.opacity = "0";
  setTimeout(() => (loader.style.display = "none"), 600);
});

/* ========= AOS ========= */
if (window.AOS) {
  AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
}

/* ========= SCROLL PROGRESS BAR ========= */
window.addEventListener("scroll", () => {
  const bar = document.getElementById("progressBar");
  if (!bar) return;
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  bar.style.width = progress + "%";
});

/* ========= BACK TO TOP ========= */
const topBtn = document.getElementById("topBtn");
if (topBtn) {
  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "flex" : "none";
  });
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ========= CURSOR GLOW ========= */
const cursor = document.getElementById("cursorGlow");
if (cursor) {
  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });
}

/* ========= DARK / LIGHT TOGGLE (visual only) ========= */
const themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeBtn.textContent = document.body.classList.contains("light-mode")
      ? "☀️"
      : "🌙";
  });
}

/* ========= MOBILE MENU ========= */
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");
if (menuButton && mobileMenu) {
  menuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

/* ========= ACTIVE NAV LINK PER PAGE ========= */
const currentPage = document.body.dataset.page;
document.querySelectorAll("nav a[data-page]").forEach((link) => {
  if (link.dataset.page === currentPage) {
    link.classList.add("active");
  }
});

/* ========= HEADER FADE ON SCROLL ========= */
const header = document.querySelector("header");
if (header) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      header.classList.add("bg-slate-950/95", "shadow-lg");
      header.classList.remove("bg-slate-950/70");
    } else {
      header.classList.remove("bg-slate-950/95", "shadow-lg");
      header.classList.add("bg-slate-950/70");
    }
  });
}

/* ========= REVEAL ON SCROLL ========= */
const revealElements = document.querySelectorAll(
  ".project-card, .skill-card, .info-card, .timeline-card, .contact-item"
);
const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealElements.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
};
revealElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "0.8s ease";
});
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* ========= FOOTER YEAR ========= */
const footerYear = document.getElementById("footerYear");
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}
