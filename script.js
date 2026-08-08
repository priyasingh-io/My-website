// ===================== HAMBURGER MENU =====================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('is-open');
    mobileMenu.classList.toggle('is-open');
  });

  // Close menu when a mobile link is tapped
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
    });
  });
}


const curtainEl = document.getElementById('curtain');
const curtainContent = document.getElementById('curtain-content');
let curtainRevealed = false;

function revealCurtain() {
  if (curtainRevealed) return;
  curtainRevealed = true;

  // Phase 1: Fade & shrink content
  curtainContent.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  curtainContent.style.opacity = '0';
  curtainContent.style.transform = 'scale(0.97)';

  // Phase 2: Slide panels apart
  setTimeout(() => {
    curtainEl.classList.add('is-revealed');

    // Phase 3: Cleanup after animation
    setTimeout(() => {
      document.body.classList.remove('curtain-active');
      curtainEl.style.transition = 'opacity 0.4s ease';
      curtainEl.style.opacity = '0';
      curtainEl.style.pointerEvents = 'none';
      setTimeout(() => curtainEl.remove(), 400);
    }, 1550);
  }, 480);
}

// Trigger on first wheel (desktop)
window.addEventListener('wheel', revealCurtain, { passive: true, once: true });

// Trigger on click on curtain
curtainEl.addEventListener('click', revealCurtain);

// Trigger on touch swipe up (mobile)
let touchStartY = 0;
window.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
}, { passive: true });
window.addEventListener('touchmove', (e) => {
  if (touchStartY - e.touches[0].clientY > 25) revealCurtain();
}, { passive: true, once: true });

// ===================== CUSTOM CURSOR =====================
const cursor = document.createElement('div');
cursor.classList.add('cursor');
// SVG glass-rose cursor — layered petals, transparent fill, rose-gold stroke
cursor.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">
  <!-- Outer petals (5) -->
  <ellipse cx="18" cy="7.5" rx="4.5" ry="8" fill="rgba(201,149,108,0.06)" stroke="rgba(201,149,108,0.7)" stroke-width="0.75" transform="rotate(0,18,18)"/>
  <ellipse cx="18" cy="7.5" rx="4.5" ry="8" fill="rgba(201,149,108,0.06)" stroke="rgba(201,149,108,0.7)" stroke-width="0.75" transform="rotate(72,18,18)"/>
  <ellipse cx="18" cy="7.5" rx="4.5" ry="8" fill="rgba(201,149,108,0.06)" stroke="rgba(201,149,108,0.7)" stroke-width="0.75" transform="rotate(144,18,18)"/>
  <ellipse cx="18" cy="7.5" rx="4.5" ry="8" fill="rgba(201,149,108,0.06)" stroke="rgba(201,149,108,0.7)" stroke-width="0.75" transform="rotate(216,18,18)"/>
  <ellipse cx="18" cy="7.5" rx="4.5" ry="8" fill="rgba(201,149,108,0.06)" stroke="rgba(201,149,108,0.7)" stroke-width="0.75" transform="rotate(288,18,18)"/>
  <!-- Inner petals (5, offset 36°) -->
  <ellipse cx="18" cy="11" rx="3" ry="5.5" fill="rgba(201,149,108,0.1)" stroke="rgba(201,149,108,0.55)" stroke-width="0.65" transform="rotate(36,18,18)"/>
  <ellipse cx="18" cy="11" rx="3" ry="5.5" fill="rgba(201,149,108,0.1)" stroke="rgba(201,149,108,0.55)" stroke-width="0.65" transform="rotate(108,18,18)"/>
  <ellipse cx="18" cy="11" rx="3" ry="5.5" fill="rgba(201,149,108,0.1)" stroke="rgba(201,149,108,0.55)" stroke-width="0.65" transform="rotate(180,18,18)"/>
  <ellipse cx="18" cy="11" rx="3" ry="5.5" fill="rgba(201,149,108,0.1)" stroke="rgba(201,149,108,0.55)" stroke-width="0.65" transform="rotate(252,18,18)"/>
  <ellipse cx="18" cy="11" rx="3" ry="5.5" fill="rgba(201,149,108,0.1)" stroke="rgba(201,149,108,0.55)" stroke-width="0.65" transform="rotate(324,18,18)"/>
  <!-- Center -->
  <circle cx="18" cy="18" r="3.5" fill="rgba(201,149,108,0.15)" stroke="rgba(201,149,108,0.75)" stroke-width="0.8"/>
  <circle cx="18" cy="18" r="1.5" fill="rgba(201,149,108,0.45)"/>
</svg>`;
const follower = document.createElement('div');
follower.classList.add('cursor-follower');
document.body.appendChild(cursor);
document.body.appendChild(follower);

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.addEventListener('mouseover', (e) => {
  const el = e.target.closest('a, button, .gallery__photo-wrap, .tag, .hero__cta');
  if (el) {
    cursor.classList.add('is-hovering');
    follower.style.transform = 'translate(-50%, -50%) scale(1.6)';
  } else {
    cursor.classList.remove('is-hovering');
    follower.style.transform = 'translate(-50%, -50%) scale(1)';
  }
});

// ===================== PARTICLE CANVAS =====================
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.4 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.28;
    this.speedY = (Math.random() - 0.5) * 0.28 - 0.08;
    this.opacity = Math.random() * 0.45 + 0.08;
    this.fadeSpeed = Math.random() * 0.003 + 0.001;
    this.growing = Math.random() > 0.5;
    const cols = ['rgba(201,149,108,', 'rgba(168,85,247,', 'rgba(232,180,160,', 'rgba(255,255,255,'];
    this.color = cols[Math.floor(Math.random() * cols.length)];
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.growing) {
      this.opacity += this.fadeSpeed;
      if (this.opacity >= 0.55) this.growing = false;
    } else {
      this.opacity -= this.fadeSpeed;
    }
    if (this.opacity <= 0 || this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
      this.reset();
    }
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color + this.opacity + ')';
    ctx.fill();
  }
}

for (let i = 0; i < 110; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===================== HERO BG IMAGE =====================
const heroBg = document.getElementById('hero-bg');
if (heroBg) {
  heroBg.style.backgroundImage = "url('photos/hero2.jpeg')";
}

// ===================== NAV SCROLL =====================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ===================== SCROLL REVEAL =====================
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseFloat(getComputedStyle(entry.target).getPropertyValue('--delay') || '0') * 1000;
      setTimeout(() => entry.target.classList.add('visible'), delay);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ===================== 3D TILT — Gallery =====================
document.querySelectorAll('.gallery__photo-wrap').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    card.style.transform = `perspective(800px) rotateX(${(y - 0.5) * -12}deg) rotateY(${(x - 0.5) * 12}deg) scale(1.02)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    card.style.transition = 'transform 0.65s cubic-bezier(0.77,0,0.175,1)';
  });
});

// ===================== 3D TILT — Message Card =====================
const msgCard = document.querySelector('.message__card');
if (msgCard) {
  msgCard.addEventListener('mousemove', (e) => {
    const rect = msgCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    msgCard.style.transform = `perspective(1000px) rotateX(${(y - 0.5) * -8}deg) rotateY(${(x - 0.5) * 8}deg)`;
    msgCard.style.transition = 'transform 0.1s ease';
  });
  msgCard.addEventListener('mouseleave', () => {
    msgCard.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    msgCard.style.transition = 'transform 0.65s cubic-bezier(0.77,0,0.175,1)';
  });
}

// ===================== HERO PARALLAX =====================
const heroSection = document.querySelector('.hero');
const heroContent = document.querySelector('.hero__content');
const heroBgEl = document.querySelector('.hero__bg');
const bgText = document.querySelector('.hero__bg-text');

if (heroSection) {
  heroSection.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    if (heroContent) heroContent.style.transform = `translate(${dx * 8}px, ${dy * 6}px)`;
    if (bgText)      bgText.style.transform      = `translate(${dx * -18}px, ${dy * -10}px)`;
    if (heroBgEl)    heroBgEl.style.transform     = `translate(${dx * 6}px, ${dy * 4}px) scale(1.05)`;
  });
  heroSection.addEventListener('mouseleave', () => {
    if (heroContent) heroContent.style.transform = '';
    if (bgText)      bgText.style.transform      = '';
    if (heroBgEl)    heroBgEl.style.transform     = 'scale(1.05)';
  });
}

// ===================== SMOOTH SCROLL =====================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
