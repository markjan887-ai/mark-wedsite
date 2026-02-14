// ===== Smooth Scroll for Navbar =====
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// ===== Active Navbar Highlight =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// ===== Scroll Fade Animation =====
const revealElements = document.querySelectorAll(
  ".hero-left, .hero-right, .skill-card, .timeline-item, .about-content, .contact-container"
);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target); // Animate only once
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => observer.observe(el));



function typeEffect() {
  const currentTitle = titles[titleIndex];

  if (isDeleting) {
    typingTarget.innerHTML = currentTitle.substring(0, charIndex--);
  } else {
    typingTarget.innerHTML = currentTitle.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentTitle.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1500); // Pause at end
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
  }

  setTimeout(typeEffect, isDeleting ? deletingSpeed : typingSpeed);
}

window.addEventListener("DOMContentLoaded", () => {
  typingTarget.innerHTML = "";
  typeEffect();
});
