/* =========================================================
   PREMIUM PORTFOLIO SCRIPT (v2)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. LOADING SCREEN
  --------------------------------------------------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('loaded');
    }, 600);
  });

  /* ---------------------------------------------------------
     2. CURRENT YEAR IN FOOTER
  --------------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     3. NAVBAR: scroll shadow + mobile toggle + active link
  --------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('open');
    });
  });

  // Smooth scroll for internal anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 70;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  // Highlight active nav link based on scroll position
  const sections = document.querySelectorAll('section[id]');
  function setActiveLink() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active-link', link.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  /* ---------------------------------------------------------
     4. SCROLL PROGRESS BAR
  --------------------------------------------------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
  }
  window.addEventListener('scroll', updateScrollProgress);
  updateScrollProgress();

  /* ---------------------------------------------------------
     5. BACK TO TOP BUTTON
  --------------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------------------------------------------------
     6. TYPING ANIMATION (Hero title)
  --------------------------------------------------------- */
  const typedTextEl = document.getElementById('typedText');
  const typingPhrases = [
    'Full Stack Developer',
    'UI/UX Developer',
    'React & Node.js Engineer',
    'Problem Solver'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = typingPhrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typedTextEl.textContent = currentPhrase.substring(0, charIndex);

    let speed = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentPhrase.length) {
      speed = 1600; // pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;
      speed = 400;
    }

    setTimeout(typeLoop, speed);
  }
  typeLoop();

  /* ---------------------------------------------------------
     7. SCROLL REVEAL ANIMATIONS (Intersection Observer)
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------
     8. ANIMATED SKILL PROGRESS BARS
  --------------------------------------------------------- */
  const progressFills = document.querySelectorAll('.progress-fill');

  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const percent = fill.getAttribute('data-percent');
        fill.style.width = `${percent}%`;
        progressObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.4 });

  progressFills.forEach(fill => progressObserver.observe(fill));

  /* ---------------------------------------------------------
     9. MOUSE FOLLOWER GLOW
  --------------------------------------------------------- */
  const cursorGlow = document.getElementById('cursorGlow');
  let glowX = 0, glowY = 0, mouseX = 0, mouseY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    cursorGlow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  /* ---------------------------------------------------------
     10. CURSOR SPARKLE TRAIL
  --------------------------------------------------------- */
  let lastSparkle = 0;
  window.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSparkle < 45) return; // throttle
    lastSparkle = now;

    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${e.clientX}px`;
    sparkle.style.top = `${e.clientY}px`;

    const angle = Math.random() * Math.PI * 2;
    const distance = 20 + Math.random() * 20;
    sparkle.style.setProperty('--sx', `${Math.cos(angle) * distance}px`);
    sparkle.style.setProperty('--sy', `${Math.sin(angle) * distance}px`);

    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 700);
  });

  /* ---------------------------------------------------------
     11. RIPPLE EFFECT ON BUTTONS
  --------------------------------------------------------- */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);

      circle.className = 'ripple-circle';
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - rect.left - size / 2}px`;
      circle.style.top = `${e.clientY - rect.top - size / 2}px`;

      this.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });

  /* ---------------------------------------------------------
     12. PROJECT CARD TILT EFFECT
  --------------------------------------------------------- */
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  /* ---------------------------------------------------------
     13. CONTACT FORM SUBMISSION (front-end only demo)
  --------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !email) {
      formStatus.textContent = 'Please fill in all required fields.';
      formStatus.style.color = '#f87171';
      return;
    }

    formStatus.style.color = '#22d3ee';
    formStatus.textContent = 'Sending...';

    // Simulated send (replace with real API/backend call as needed)
    setTimeout(() => {
      formStatus.textContent = `Thanks, ${name}! Your message has been sent.`;
      contactForm.reset();
    }, 1200);
  });

  /* ---------------------------------------------------------
     14. BACKGROUND PARTICLE ANIMATION (glitter, foreground)
  --------------------------------------------------------- */
  const particleCanvas = document.getElementById('particleCanvas');
  const pCtx = particleCanvas.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let particles = [];
  let pWidth, pHeight;

  function resizeParticleCanvas() {
    pWidth = particleCanvas.width = window.innerWidth;
    pHeight = particleCanvas.height = window.innerHeight;
  }
  resizeParticleCanvas();
  window.addEventListener('resize', resizeParticleCanvas);

  const glitterColors = ['#3b82f6', '#8b5cf6', '#22d3ee'];

  function createParticles() {
    const count = Math.min(90, Math.floor((pWidth * pHeight) / 18000));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * pWidth,
        y: Math.random() * pHeight,
        radius: Math.random() * 1.8 + 0.6,
        color: glitterColors[Math.floor(Math.random() * glitterColors.length)],
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: (Math.random() - 0.5) * 0.25,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinklePhase: Math.random() * Math.PI * 2
      });
    }
  }
  createParticles();
  window.addEventListener('resize', createParticles);

  function drawParticles() {
    pCtx.clearRect(0, 0, pWidth, pHeight);

    particles.forEach(p => {
      p.twinklePhase += p.twinkleSpeed;
      const opacity = 0.35 + Math.abs(Math.sin(p.twinklePhase)) * 0.5;

      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      pCtx.fillStyle = p.color;
      pCtx.globalAlpha = opacity;
      pCtx.shadowBlur = 6;
      pCtx.shadowColor = p.color;
      pCtx.fill();

      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0) p.x = pWidth;
      if (p.x > pWidth) p.x = 0;
      if (p.y < 0) p.y = pHeight;
      if (p.y > pHeight) p.y = 0;
    });

    pCtx.globalAlpha = 1;
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  /* ---------------------------------------------------------
     15. ANIMATED STAR FIELD (background layer)
     A slower, deeper layer of tiny twinkling stars sitting
     behind the glitter particles for extra depth.
  --------------------------------------------------------- */
  const starCanvas = document.getElementById('starCanvas');
  const sCtx = starCanvas.getContext('2d');

  let stars = [];
  let sWidth, sHeight;

  function resizeStarCanvas() {
    sWidth = starCanvas.width = window.innerWidth;
    sHeight = starCanvas.height = window.innerHeight;
  }
  resizeStarCanvas();
  window.addEventListener('resize', resizeStarCanvas);

  function createStars() {
    const count = Math.min(140, Math.floor((sWidth * sHeight) / 12000));
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * sWidth,
        y: Math.random() * sHeight,
        radius: Math.random() * 1.2 + 0.3,
        twinkleSpeed: Math.random() * 0.015 + 0.003,
        twinklePhase: Math.random() * Math.PI * 2
      });
    }
  }
  createStars();
  window.addEventListener('resize', createStars);

  function drawStars() {
    sCtx.clearRect(0, 0, sWidth, sHeight);

    stars.forEach(s => {
      s.twinklePhase += s.twinkleSpeed;
      const opacity = 0.2 + Math.abs(Math.sin(s.twinklePhase)) * 0.6;

      sCtx.beginPath();
      sCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      sCtx.fillStyle = '#ffffff';
      sCtx.globalAlpha = opacity;
      sCtx.fill();
    });

    sCtx.globalAlpha = 1;
    requestAnimationFrame(drawStars);
  }

  if (!prefersReducedMotion) {
    drawStars();
  } else {
    drawStars();
  }

});
