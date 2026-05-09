// =====================
// REVEAL ON SCROLL
// =====================
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// =====================
// HAMBURGER MENU
// =====================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// =====================
// PRICING TOGGLE
// =====================
const toggleSwitch = document.getElementById('toggleSwitch');
const toggleMonthly = document.getElementById('toggleMonthly');
const toggleYearly = document.getElementById('toggleYearly');
const starterPrice = document.getElementById('starterPrice');
const proPrice = document.getElementById('proPrice');
const enterprisePrice = document.getElementById('enterprisePrice');

let isYearly = false;

const monthlyPrices = { starter: 0, pro: 29, enterprise: 99 };
const yearlyPrices = { starter: 0, pro: 23, enterprise: 79 };

toggleSwitch.addEventListener('click', () => {
  isYearly = !isYearly;
  toggleSwitch.classList.toggle('on', isYearly);
  toggleMonthly.classList.toggle('active', !isYearly);
  toggleYearly.classList.toggle('active', isYearly);

  const prices = isYearly ? yearlyPrices : monthlyPrices;

  animatePrice(starterPrice, prices.starter);
  animatePrice(proPrice, prices.pro);
  animatePrice(enterprisePrice, prices.enterprise);
});

function animatePrice(el, target) {
  const start = parseInt(el.textContent);
  const duration = 300;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.round(start + (target - start) * progress);
    el.textContent = value;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// =====================
// FAQ ACCORDION
// =====================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq-q');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    faqItems.forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// =====================
// NAVBAR SCROLL EFFECT
// =====================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.borderBottomColor = 'rgba(255,255,255,0.1)';
  } else {
    navbar.style.borderBottomColor = 'rgba(255,255,255,0.07)';
  }
});

// =====================
// SMOOTH CLOSE MOBILE MENU ON LINK CLICK
// =====================
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});