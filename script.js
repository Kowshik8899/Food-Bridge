// ===========================
// FOODBRIDGE – GLOBAL SCRIPT
// ===========================

// ── NAVBAR SCROLL
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ── MOBILE MENU
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) navLinks.classList.remove('open');
  });
}

// ── COUNTER ANIMATION
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString();
    if (current >= target) clearInterval(timer);
  }, 16);
}

// ── INTERSECTION OBSERVER (fade-in + counters)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // counters
      entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in, .hero-stats, .step-card, .feed-card, .need-card, .donor-card, .impact-stat-card').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ── PROGRESS BARS
document.querySelectorAll('.progress-fill').forEach(bar => {
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      const w = bar.dataset.progress || '0';
      bar.style.width = w + '%';
      obs.disconnect();
    }
  }, { threshold: 0.3 });
  obs.observe(bar);
});

// ── MAP DOTS INTERACTION
document.querySelectorAll('.map-dot').forEach(dot => {
  dot.addEventListener('mouseenter', (e) => {
    const tip = dot.querySelector('.map-tooltip');
    if (tip) tip.style.display = 'block';
  });
  dot.addEventListener('mouseleave', () => {
    const tip = dot.querySelector('.map-tooltip');
    if (tip) tip.style.display = 'none';
  });
});

// ── FOOD TYPE SELECTOR
document.querySelectorAll('.food-type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.food-type-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

// ── DONATE FORM SUBMIT
const donateForm = document.getElementById('donateForm');
const successModal = document.getElementById('successModal');
if (donateForm && successModal) {
  donateForm.addEventListener('submit', (e) => {
    e.preventDefault();
    successModal.classList.add('active');
  });
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) successModal.classList.remove('active');
  });
  const modalClose = document.getElementById('modalClose');
  if (modalClose) modalClose.addEventListener('click', () => successModal.classList.remove('active'));
}

// ── FILTER BUTTONS
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.filters-bar').querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    // Filter logic for need cards
    const filter = btn.dataset.filter;
    document.querySelectorAll('.need-card').forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ── DONOR SEARCH
const donorSearch = document.getElementById('donorSearch');
if (donorSearch) {
  donorSearch.addEventListener('input', () => {
    const q = donorSearch.value.toLowerCase();
    document.querySelectorAll('.donor-card').forEach(card => {
      const name = card.querySelector('h4')?.textContent.toLowerCase() || '';
      card.style.display = name.includes(q) ? '' : 'none';
    });
  });
}

// ── SCROLL TO TOP
window.addEventListener('scroll', () => {
  const btn = document.getElementById('scrollTop');
  if (btn) btn.style.opacity = window.scrollY > 400 ? '1' : '0';
});
