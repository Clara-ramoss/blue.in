// menu mobile
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('.nav');
hamburger?.addEventListener('click', () => {
  nav.classList.toggle('nav--open');
  const spans = hamburger.querySelectorAll('span');
  spans[0].style.transform = nav.classList.contains('nav--open') ? 'translateY(7px) rotate(45deg)' : '';
  spans[1].style.opacity = nav.classList.contains('nav--open') ? '0' : '1';
  spans[2].style.transform = nav.classList.contains('nav--open') ? 'translateY(-7px) rotate(-45deg)' : '';
});

// scroll-reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
}, { threshold: 0.14 });
revealEls.forEach(el => io.observe(el));

// footer year
document.getElementById('year').textContent = new Date().getFullYear();

// contato (fake submit)
const form = document.getElementById('contactForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  form.querySelector('.form__ok').textContent = 'Mensagem enviada! Obrigado 💙';
  form.reset();
});
/* =============== PATCH: Rolagem suave (com fechamento do menu mobile) =============== */
const anchorLinks = document.querySelectorAll('.menu a[href^="#"], .btn[href^="#"]');
anchorLinks.forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id && id.length > 1 && document.querySelector(id)) {
      e.preventDefault();
      document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
      // fecha menu mobile se estiver aberto
      document.querySelector('.nav')?.classList.remove('nav--open');
    }
  });
});

/* =============== PATCH: Link ativo no header conforme a rolagem =============== */
const sections = document.querySelectorAll('section[id]');
const mapLinks = {};
anchorLinks.forEach(a => {
  const id = a.getAttribute('href');
  if (id && id.startsWith('#')) mapLinks[id.slice(1)] = a;
});

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const link = mapLinks[entry.target.id];
    if (!link) return;
    if (entry.isIntersecting) {
      Object.values(mapLinks).forEach(l => l.classList.remove('is-active'));
      link.classList.add('is-active');
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0.01 });

sections.forEach(s => activeObserver.observe(s));
