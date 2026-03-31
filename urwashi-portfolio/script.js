// ===== EMAILJS INIT =====
emailjs.init("0x0IQA_bD4eylx8B6"); // Initialized with public key

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById("theme-toggle");
const sunIcon = document.getElementById("sun-icon");
const moonIcon = document.getElementById("moon-icon");
const html = document.documentElement;

function setTheme(theme) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  if (theme === "dark") {
    sunIcon.style.display = "block";
    moonIcon.style.display = "none";
  } else {
    sunIcon.style.display = "none";
    moonIcon.style.display = "block";
  }
}

// Restore saved theme
const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

// ===== SCROLL PROGRESS =====
const progressBar = document.getElementById("scroll-progress");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = progress + "%";
  updateActiveNav();
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

// Close menu when a link is clicked
navLinks.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
function updateActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  const scrollY = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollY >= top && scrollY < top + height) {
      navItems.forEach(item => item.classList.remove("active"));
      const active = document.querySelector(`.nav-link[href="#${id}"]`);
      if (active) active.classList.add("active");
    }
  });
}

// ===== TYPING ANIMATION =====
const typingText = document.getElementById("typing-text");
const phrases = ["Full Stack Developer"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeTimeout;

function type() {
  const current = phrases[phraseIndex];

  if (!isDeleting) {
    typingText.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      typeTimeout = setTimeout(type, 1800);
      return;
    }
  } else {
    typingText.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeTimeout = setTimeout(type, 400);
      return;
    }
  }

  const speed = isDeleting ? 55 : 90;
  typeTimeout = setTimeout(type, speed);
}

type();

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll(".reveal, .reveal-right");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = entry.target.dataset.delay || "0s";
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
);

revealElements.forEach((el, i) => {
  revealObserver.observe(el);
});

// Stagger skill cards
document.querySelectorAll(".skills-grid .skill-card").forEach((card, i) => {
  card.style.setProperty("--i", i);
  card.classList.add("reveal");
  revealObserver.observe(card);
});

// ===== CONTACT FORM (EMAILJS) =====
const contactForm = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const formSuccess = document.getElementById("form-success");
const formError = document.getElementById("form-error");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Hide previous messages
  formSuccess.style.display = "none";
  formError.style.display = "none";

  // Button loading state
  const originalHTML = submitBtn.innerHTML;
  submitBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
    </svg>
    Sending...
  `;
  submitBtn.disabled = true;

  try {
    const params = {
      from_name: document.getElementById("name").value,
      from_email: document.getElementById("email").value,
      message: document.getElementById("message").value
    };
    await emailjs.send("service_ysg63cf", "template_gbknh16", params);

    formSuccess.style.display = "flex";
    contactForm.reset();
    setTimeout(() => { formSuccess.style.display = "none"; }, 5000);
  } catch (error) {
    console.error("EmailJS Error:", error);
    formError.style.display = "flex";
    setTimeout(() => { formError.style.display = "none"; }, 5000);
  } finally {
    submitBtn.innerHTML = originalHTML;
    submitBtn.disabled = false;
  }
});

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({ top: target.offsetTop - 68, behavior: "smooth" });
    }
  });
});

// ===== CSS Spin Keyframe (injected for spinner) =====
const styleTag = document.createElement("style");
styleTag.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
document.head.appendChild(styleTag);

// ===== NAVBAR shadow on scroll =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    navbar.style.boxShadow = "0 4px 30px rgba(0,0,0,0.3)";
  } else {
    navbar.style.boxShadow = "none";
  }
});