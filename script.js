/* ═══════════════════════════════════════════════════════════
   JAHNAVI BODICHERLA — PORTFOLIO SCRIPT
   Handles: Loader, Cursor, Typed, Navbar, Scroll Reveal,
            Skill Bars, Stats Counter, Filter, Contact Form
═══════════════════════════════════════════════════════════ */

// ── LOADER ────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    // Trigger initial reveal animations
    handleReveal();
    animateStats();
  }, 1600);
});

// ── CUSTOM CURSOR ─────────────────────────────────────────
const dot   = document.querySelector('.cursor-dot');
const ring  = document.querySelector('.cursor-ring');
let ringX = 0, ringY = 0, mx = 0, my = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left  = mx + 'px';
  dot.style.top   = my + 'px';
});

(function animateRing() {
  ringX += (mx - ringX) * 0.12;
  ringY += (my - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

// Cursor enlarge on interactive elements
document.querySelectorAll('a, button, .project-card, .skill-card, .cert-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width  = '58px';
    ring.style.height = '58px';
    ring.style.borderColor = 'rgba(108,99,255,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width  = '36px';
    ring.style.height = '36px';
    ring.style.borderColor = 'rgba(108,99,255,0.5)';
  });
});

// ── TYPED EFFECT ──────────────────────────────────────────
const phrases = [
  'Computer Science Student',
  'Aspiring Full Stack Developer',
  'Java & Python Enthusiast',
  'Frontend Developer'
];
const typedEl = document.getElementById('typed');
let pIdx = 0, cIdx = 0, isDeleting = false;
const typingSpeed = 80, deletingSpeed = 45, pauseTime = 1800;

function typeWriter() {
  const phrase = phrases[pIdx];
  if (isDeleting) {
    typedEl.textContent = phrase.substring(0, cIdx - 1);
    cIdx--;
    if (cIdx === 0) { isDeleting = false; pIdx = (pIdx + 1) % phrases.length; setTimeout(typeWriter, 400); return; }
    setTimeout(typeWriter, deletingSpeed);
  } else {
    typedEl.textContent = phrase.substring(0, cIdx + 1);
    cIdx++;
    if (cIdx === phrase.length) { isDeleting = true; setTimeout(typeWriter, pauseTime); return; }
    setTimeout(typeWriter, typingSpeed);
  }
}
typeWriter();

// ── NAVBAR ────────────────────────────────────────────────
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

// Scroll behavior
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
  handleReveal();
  handleScrollTop();
  animateSkillBars();
  animateStats();
});

// Hamburger toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Active nav section highlight
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const h   = sec.offsetHeight;
    const id  = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + h) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

// ── SCROLL REVEAL ─────────────────────────────────────────
function handleReveal() {
  document.querySelectorAll('[data-reveal]').forEach((el, i) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.style.transitionDelay = `${(i % 6) * 0.07}s`;
      el.classList.add('revealed');
    }
  });
}

// ── SKILL BARS ────────────────────────────────────────────
let skillsAnimated = false;
function animateSkillBars() {
  if (skillsAnimated) return;
  const section = document.getElementById('skills');
  if (!section) return;
  const rect = section.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    skillsAnimated = true;
    document.querySelectorAll('.skill-fill').forEach(bar => {
      const w = bar.getAttribute('data-width');
      setTimeout(() => { bar.style.width = w + '%'; }, 200);
    });
  }
}

// ── STATS COUNTER ─────────────────────────────────────────
let statsAnimated = false;
function animateStats() {
  if (statsAnimated) return;
  const section = document.getElementById('about');
  if (!section) return;
  const rect = section.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    statsAnimated = true;
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = parseInt(el.getAttribute('data-count'));
      let current = 0;
      const step  = Math.max(1, Math.floor(target / 40));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { el.textContent = target; clearInterval(timer); }
        else { el.textContent = current; }
      }, 40);
    });
  }
}

// ── SKILLS FILTER ─────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    document.querySelectorAll('.skill-card').forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeIn 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── SCROLL TO TOP ─────────────────────────────────────────
const scrollTopBtn = document.getElementById('scrollTop');
function handleScrollTop() {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── CONTACT FORM ──────────────────────────────────────────
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
  setTimeout(() => {
    btn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
    btn.disabled = false;
    document.getElementById('formSuccess').classList.add('show');
    this.reset();
    setTimeout(() => {
      document.getElementById('formSuccess').classList.remove('show');
    }, 5000);
  }, 1400);
});

// ── TILT EFFECT ON PROJECT CARDS ──────────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -12;
    card.style.transform = `translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.08s linear';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1)';
  });
});

// ── BUTTON RIPPLE ─────────────────────────────────────────
document.querySelectorAll('.btn, .proj-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size  = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position:absolute;
      width:${size}px; height:${size}px;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top  - size/2}px;
      background:rgba(255,255,255,0.2);
      border-radius:50%;
      transform:scale(0);
      animation:rippleAnim 0.5s linear;
      pointer-events:none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

// Add ripple keyframe dynamically
const style = document.createElement('style');
style.textContent = `
@keyframes rippleAnim { to { transform:scale(2.5); opacity:0; } }
@keyframes fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:none; } }
`;
document.head.appendChild(style);

// ── HERO IMAGE MOUSE PARALLAX ─────────────────────────────
const heroImg = document.querySelector('.hero-image-wrap');
if (heroImg) {
  document.addEventListener('mousemove', e => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    heroImg.style.transform = `translateY(${Math.sin(Date.now()/2000)*14}px) rotateY(${dx * 4}deg) rotateX(${-dy * 4}deg)`;
  });
}

// Initial call for elements in viewport on page load
setTimeout(() => {
  handleReveal();
  animateStats();
  animateSkillBars();
}, 1700);
