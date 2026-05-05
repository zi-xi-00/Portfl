// ===== Year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== GSAP setup =====
gsap.registerPlugin(ScrollTrigger);

// ===== Cursor glow follow =====
const cursorGlow = document.getElementById("cursorGlow");
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let glowX = mouseX;
let glowY = mouseY;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateGlow() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  if (cursorGlow) cursorGlow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;
  requestAnimationFrame(animateGlow);
}
animateGlow();

// ===== Reveal on scroll (Intersection Observer fallback) =====
const reveals = document.querySelectorAll("[data-reveal]");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
);
reveals.forEach((el) => revealObserver.observe(el));

// ===== Card tilt effect =====
const tiltCards = document.querySelectorAll(".tilt");
tiltCards.forEach((card) => {
  let rect;
  card.addEventListener("mouseenter", () => {
    rect = card.getBoundingClientRect();
  });
  card.addEventListener("mousemove", (e) => {
    if (!rect) rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * -4;
    const ry = ((x - cx) / cx) * 4;
    card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1200px) rotateX(0) rotateY(0)";
  });
});

// ===== Parallax background orbs =====
const orbs = document.querySelectorAll(".bg-orb");
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  orbs.forEach((orb, i) => {
    const speed = 0.15 + i * 0.08;
    orb.style.transform = `translateY(${scrollY * speed}px)`;
  });
});

// ===== GSAP hero entry timeline =====
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
tl.from(".nav", { y: -30, opacity: 0, duration: 0.8 })
  .from(
    ".hero-badge",
    { y: 20, opacity: 0, duration: 0.6 },
    "-=0.4"
  )
  .from(
    ".hero-title",
    { y: 50, opacity: 0, duration: 1, stagger: 0.05 },
    "-=0.3"
  )
  .from(".hero-sub", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
  .from(
    ".hero-meta, .card-hero .btn-pill",
    { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 },
    "-=0.4"
  )
  .from(
    ".hero-3d-orb",
    { scale: 0.6, opacity: 0, duration: 1.2, ease: "elastic.out(1, 0.6)" },
    "-=0.8"
  )
  .from(
    ".hero-3d-chip, .hero-3d-ring",
    { scale: 0, opacity: 0, duration: 0.6, stagger: 0.1 },
    "-=0.8"
  );

// ===== GSAP scroll-triggered parallax for hero card =====
gsap.to(".card-hero-content", {
  y: -40,
  scrollTrigger: {
    trigger: ".card-hero",
    start: "top top+=80",
    end: "bottom top",
    scrub: 1,
  },
});

gsap.to(".hero-3d", {
  y: 80,
  scale: 0.92,
  scrollTrigger: {
    trigger: ".card-hero",
    start: "top top+=80",
    end: "bottom top",
    scrub: 1,
  },
});

// ===== Section title parallax =====
gsap.utils.toArray(".section-title").forEach((title) => {
  gsap.from(title, {
    y: 60,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: title,
      start: "top 85%",
    },
  });
});

// ===== Marquee scroll speedup =====
const marqueeTrack = document.querySelector(".marquee-track");
let marqueeSpeed = 30;
let lastScrollY = 0;
window.addEventListener("scroll", () => {
  const delta = Math.abs(window.scrollY - lastScrollY);
  lastScrollY = window.scrollY;
  if (delta > 5 && marqueeTrack) {
    marqueeTrack.style.animationDuration = "10s";
    clearTimeout(marqueeTrack._timeout);
    marqueeTrack._timeout = setTimeout(() => {
      marqueeTrack.style.animationDuration = "30s";
    }, 200);
  }
});

// ===== Animated counters =====
const counters = document.querySelectorAll(".stat-num");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target, 10);
        const duration = 1500;
        const start = performance.now();
        const startVal = 0;
        const animate = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          entry.target.textContent = Math.floor(startVal + (target - startVal) * eased);
          if (progress < 1) requestAnimationFrame(animate);
          else entry.target.textContent = target;
        };
        requestAnimationFrame(animate);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
counters.forEach((c) => counterObserver.observe(c));

// ===== Magnetic buttons =====
document.querySelectorAll(".btn-pill, .cta-arrow").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });
});

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (targetId === "#" || !targetId) return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// ===== Nav background on scroll =====
const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => {
  if (window.scrollY > 30) nav.classList.add("scrolled");
  else nav.classList.remove("scrolled");
});

// ===== 3D chip subtle rotation on mouse move (parallax inside hero) =====
const heroCard = document.querySelector(".card-hero");
const hero3d = document.querySelector(".hero-3d");
if (heroCard && hero3d) {
  heroCard.addEventListener("mousemove", (e) => {
    const rect = heroCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    hero3d.style.transform = `translateY(-50%) translateX(${x * 14}px) translateY(${y * 14}px)`;
  });
  heroCard.addEventListener("mouseleave", () => {
    hero3d.style.transform = "translateY(-50%)";
  });
}
