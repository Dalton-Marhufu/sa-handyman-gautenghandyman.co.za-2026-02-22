const navWrap = document.querySelector('.nav-wrap');
const menuToggle = document.getElementById('menuToggle');
const leadForm = document.getElementById('leadForm');
const formNote = document.getElementById('formNote');

menuToggle?.addEventListener('click', () => {
  const open = navWrap.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    navWrap.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

function animateCounter(el, target, duration = 1200) {
  const start = performance.now();
  const from = 0;
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(from + (target - from) * eased).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const target = Number(entry.target.dataset.counter || 0);
    animateCounter(entry.target, target);
    obs.unobserve(entry.target);
  });
}, { threshold: 0.7 });

document.querySelectorAll('[data-counter]').forEach(el => statObserver.observe(el));

leadForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  formNote.textContent = 'Sending your enquiry...';
  formNote.style.color = '#4b5ecf';

  await new Promise(res => setTimeout(res, 1200));

  leadForm.reset();
  formNote.textContent = 'Thanks! Your request has been sent. We will contact you shortly.';
  formNote.style.color = '#1d8a43';
});
