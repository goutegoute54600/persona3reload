/* ═══════════════════════════════════════════════════════════
   PERSONA 3 RELOAD SITE — main.js
   Starfield · Boot · Scroll reveal · Clock · Interactions
═══════════════════════════════════════════════════════════ */

'use strict';

// ═══════════════════════════════════════════════════════════
// STARFIELD CANVAS
// ═══════════════════════════════════════════════════════════

(function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H;
  const stars = [];
  const particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  // Create stars
  for (let i = 0; i < 210; i++) {
    stars.push({
      x:   Math.random() * 1920,
      y:   Math.random() * 1080,
      r:   Math.random() * 1.4 + 0.2,
      op:  Math.random(),
      sp:  Math.random() * 0.006 + 0.002,
      ph:  Math.random() * Math.PI * 2,
    });
  }

  // Create slow blue particles
  for (let i = 0; i < 14; i++) {
    particles.push({
      x:   Math.random() * 1920,
      y:   Math.random() * 1080,
      vx:  (Math.random() - 0.5) * 0.14,
      vy:  (Math.random() - 0.5) * 0.09,
      r:   Math.random() * 1.8 + 0.5,
      op:  Math.random() * 0.28 + 0.07,
    });
  }

  let t = 0;

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Subtle radial background glow
    const grad = ctx.createRadialGradient(W * 0.4, H * 0.28, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
    grad.addColorStop(0, 'rgba(0, 24, 68, 0.12)');
    grad.addColorStop(0.55, 'rgba(0, 9, 25, 0.06)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    t += 0.007;

    // Draw stars (twinkling)
    for (const s of stars) {
      const op = 0.08 + 0.55 * Math.sin(s.ph + t * s.sp * 60);
      ctx.beginPath();
      ctx.arc((s.x / 1920) * W, (s.y / 1080) * H, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 216, 244, ${op.toFixed(2)})`;
      ctx.fill();
    }

    // Draw particles (slow drift)
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0)    p.x = 1920;
      if (p.x > 1920) p.x = 0;
      if (p.y < 0)    p.y = 1080;
      if (p.y > 1080) p.y = 0;

      ctx.beginPath();
      ctx.arc((p.x / 1920) * W, (p.y / 1080) * H, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(74, 143, 255, ${p.op.toFixed(2)})`;
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  draw();
})();

// ═══════════════════════════════════════════════════════════
// BOOT SEQUENCE
// ═══════════════════════════════════════════════════════════

(function runBoot() {
  const boot   = document.getElementById('boot');
  const app    = document.getElementById('app');
  const heroEls = document.querySelectorAll('.reveal-up');

  // Hide app until boot done
  app.classList.remove('ready');

  // Boot disappears after 3s
  setTimeout(() => {
    boot.classList.add('out');

    setTimeout(() => {
      boot.style.display = 'none';
      // Fade in app
      app.classList.add('ready');

      // Trigger hero text animations
      heroEls.forEach((el) => {
        el.classList.add('active');
      });
    }, 900);
  }, 3000);
})();

// ═══════════════════════════════════════════════════════════
// SCROLL REVEAL
// ═══════════════════════════════════════════════════════════

(function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  els.forEach((el) => observer.observe(el));
})();

// ═══════════════════════════════════════════════════════════
// CLOCK — NAV TIME
// ═══════════════════════════════════════════════════════════

(function initClock() {
  const timeEl = document.getElementById('nav-time');
  if (!timeEl) return;

  function tick() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    timeEl.textContent = h + ':' + m;
  }

  tick();
  setInterval(tick, 30_000);
})();

// ═══════════════════════════════════════════════════════════
// SMOOTH NAV LINKS — active highlight on scroll
// ═══════════════════════════════════════════════════════════

(function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.style.color = '';
            link.style.borderBottomColor = '';
            if (link.getAttribute('href') === `#${id}`) {
              link.style.color = 'var(--moon)';
              link.style.borderBottomColor = 'var(--bright)';
            }
          });
        }
      });
    },
    {
      threshold: 0.45,
    }
  );

  sections.forEach((s) => observer.observe(s));
})();

// ═══════════════════════════════════════════════════════════
// PARALLAX — Tartarus image subtle scroll effect
// ═══════════════════════════════════════════════════════════

(function initParallax() {
  const imgWrap = document.querySelector('.tartarus-img-wrap img');
  if (!imgWrap) return;

  function onScroll() {
    const section = document.querySelector('.section-tartarus');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const progress = -rect.top / (window.innerHeight + rect.height);
    const offset = progress * 40;
    imgWrap.style.transform = `translateY(${offset}px) scale(1.08)`;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();

// ═══════════════════════════════════════════════════════════
// GLITCH TITLE — subtle random glitch on hero title
// ═══════════════════════════════════════════════════════════

(function initGlitch() {
  const title = document.querySelector('.hero-title');
  if (!title) return;

  function doGlitch() {
    title.style.transform = `translateX(${(Math.random() - 0.5) * 4}px) skewX(${(Math.random() - 0.5) * 1.5}deg)`;
    title.style.textShadow = `${(Math.random() - 0.5) * 6}px 0 0 rgba(74,143,255,0.6), 0 0 40px rgba(74,143,255,0.3)`;

    setTimeout(() => {
      title.style.transform = '';
      title.style.textShadow = '';
    }, 80);
  }

  // Random glitch every 4–8 seconds
  function scheduleGlitch() {
    const delay = 4000 + Math.random() * 4000;
    setTimeout(() => {
      doGlitch();
      scheduleGlitch();
    }, delay);
  }

  // Start after boot
  setTimeout(scheduleGlitch, 4000);
})();

// ═══════════════════════════════════════════════════════════
// CURSOR GLOW — subtle blue trail
// ═══════════════════════════════════════════════════════════

(function initCursorGlow() {
  const glow = document.createElement('div');
  glow.id = 'cursor-glow';
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(74,143,255,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 1000;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    opacity: 0;
  `;
  document.body.appendChild(glow);

  let active = false;

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
    if (!active) {
      glow.style.opacity = '1';
      active = true;
    }
  });

  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
    active = false;
  });
})();
