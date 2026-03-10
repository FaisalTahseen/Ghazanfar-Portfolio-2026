// ===== DOM Elements =====
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileOverlay = document.querySelector('.mobile-overlay');
const themeToggles = document.querySelectorAll('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const mobileNavLinks = document.querySelectorAll('.mobile-menu .nav-links a');
const cursorGlow = document.querySelector('.cursor-glow');

// ===== Preloader =====
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hidden'), 600);
  }
  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });
  }
  // Initialize Typed.js
  if (typeof Typed !== 'undefined') {
    new Typed('#typed-text', {
      strings: [
        'Web Developer',
        'Frontend Engineer',
        'Freelancer',
        'CS Student',
        'Creative Coder',
        'Problem Solver'
      ],
      typeSpeed: 50, backSpeed: 30, backDelay: 2200,
      loop: true, showCursor: true, cursorChar: '_'
    });
  }
  // Trigger initial checks
  animateSkillBars();
  updateActiveNav();
});

// ===== Cursor glow follow =====
if (cursorGlow) {
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });
}

// ===== Theme Toggle =====
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  const icon = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  themeToggles.forEach(btn => { btn.innerHTML = icon; });
}
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);
themeToggles.forEach(btn => {
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
});

// ===== Navbar Scroll =====
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const y = window.scrollY;
      navbar.classList.toggle('scrolled', y > 50);
      scrollTopBtn.classList.toggle('visible', y > 500);
      updateActiveNav();
      ticking = false;
    });
    ticking = true;
  }
});

// ===== Mobile Menu =====
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  mobileOverlay.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});
function closeMobileMenu() {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('active');
  mobileOverlay.classList.remove('active');
  document.body.style.overflow = '';
}
mobileOverlay.addEventListener('click', closeMobileMenu);
mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      closeMobileMenu();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== Active Nav =====
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 150;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollPos >= top && scrollPos < top + height) {
      document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
      document.querySelectorAll(`.nav-links a[href="#${id}"]`).forEach(l => l.classList.add('active'));
    }
  });
}

// ===== Scroll Top =====
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Stats Counter =====
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(counter => {
    if (counter.dataset.animated) return;
    const target = parseInt(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const update = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current) + suffix;
        requestAnimationFrame(update);
      } else {
        counter.textContent = target + suffix;
        counter.dataset.animated = 'true';
      }
    };
    update();
  });
}

// ===== Skill Bars =====
function animateSkillBars() {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    if (bar.dataset.animated) return;
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      bar.style.width = bar.dataset.width;
      bar.dataset.animated = 'true';
    }
  });
}
window.addEventListener('scroll', animateSkillBars);

// ===== Intersection Observers =====
const observerOpts = { threshold: 0.2 };
const aboutSection = document.querySelector('#about');
if (aboutSection) {
  new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) animateCounters(); });
  }, observerOpts).observe(aboutSection);
}
const skillsSection = document.querySelector('#skills');
if (skillsSection) {
  new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) animateSkillBars(); });
  }, observerOpts).observe(skillsSection);
}

// ===== Contact Form =====
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.btn-submit');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent Successfully!';
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; contactForm.reset(); }, 3000);
  });
}

// ===== Tilt effect on project cards =====
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-10px) perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
