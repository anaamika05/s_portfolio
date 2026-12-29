const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const fightDialog = document.querySelector('.fight-dialog');
const fightPlayer = fightDialog.querySelector('.fight-player');
const fightClose = fightDialog.querySelector('.fight-close');
const fightMessage = fightDialog.querySelector('.fight-playback-message');
let lastFightTrigger;

document.querySelectorAll('.fight-card').forEach(card => {
  card.addEventListener('click', () => {
    lastFightTrigger = card;
    fightMessage.textContent = '';
    fightPlayer.src = card.dataset.video;
    fightPlayer.load();
    fightDialog.showModal();
    fightPlayer.play().catch(() => {
      fightMessage.textContent = 'Playback could not start. Use the video controls to try again.';
    });
  });
});

fightClose.addEventListener('click', () => fightDialog.close());

fightDialog.addEventListener('click', event => {
  if (event.target === fightDialog) fightDialog.close();
});

fightDialog.addEventListener('close', () => {
  fightPlayer.pause();
  fightPlayer.removeAttribute('src');
  fightPlayer.load();
  fightMessage.textContent = '';
  if (lastFightTrigger) lastFightTrigger.focus();
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.section-heading, .about-content, .expertise-card, .timeline-item, .achievement-row, .education-grid, .contact-links').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => activeObserver.observe(section));
