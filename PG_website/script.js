/* =====================================================
   ========== DOM REFERENCES ==========
   ===================================================== */
const header = document.querySelector('header');
const nav = document.querySelector('nav');
const themeToggle = document.getElementById('theme-toggle');


/* =====================================================
   ========== HAMBURGER MENU (MOBILE NAV) ==========
   ===================================================== */
const hamburger = document.createElement('div');
hamburger.className = 'hamburger';
hamburger.innerHTML = '<div></div><div></div><div></div>';
header.appendChild(hamburger);

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('toggle');
  nav.classList.toggle('active');
});


/* =====================================================
   ========== THEME TOGGLE + PERSISTENCE ==========
   ===================================================== */
const THEME_KEY = 'theme';

/* Apply saved theme on load */
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.textContent = '🌙';
  } else {
    themeToggle.textContent = '☀️';
  }
});

/* Toggle theme */
themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light-mode');

  localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
  themeToggle.textContent = isLight ? '🌙' : '☀️';
});


/* =====================================================
   ========== NEWS CARD EXPAND / COLLAPSE ==========
   ===================================================== */
document.querySelectorAll('.read-more-btn').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.news-card');
    const expanded = card.classList.toggle('expanded');

    button.textContent = expanded ? 'Show Less' : 'Read More';
  });
});


/* =====================================================
   ========== HERO BACKGROUND ANIMATION ==========
   ===================================================== */
new FinisherHeader({
  count: 5,
  size: {
    min: 900,
    max: 1500,
    pulse: 0
  },
  speed: {
    x: { min: 0, max: 0.5 },
    y: { min: 0, max: 0 }
  },
  colors: {
    background: '#0c116f',
    particles: ['#6be5ff', '#ff333d', '#ffde00']
  },
  blending: 'lighten',
  opacity: {
    center: 0.15,
    edge: 0.05
  },
  skew: 0,
  shapes: ['c', 't', 's']
});
