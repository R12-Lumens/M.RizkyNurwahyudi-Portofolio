// Tahun di footer
document.getElementById('yr').textContent = new Date().getFullYear();

// Menu mobile
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  }
});

// Menu aktif mengikuti scroll
const links = [...menu.querySelectorAll('a')];
const secs = links.map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secs.forEach(s => s && spy.observe(s));

// Filter proyek
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.project');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('on'));
  chip.classList.add('on');
  const filter = chip.dataset.f;
  cards.forEach((card, i) => {
    const match = filter === 'all' || card.dataset.c === filter;
    if (match) {
      card.hidden = false;
      // Stagger reveal on filter
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      requestAnimationFrame(() => {
        card.style.transition = 'opacity .3s ease, transform .3s ease';
        card.style.opacity = '1';
        card.style.transform = 'none';
      });
    } else {
      card.style.opacity = '0';
      card.style.transform = 'translateY(-16px)';
      setTimeout(() => { card.hidden = true; }, 300);
    }
  });
  chips.forEach(c => c.setAttribute('aria-pressed', c === chip));
}));

// Jika foto belum ada, tampilkan inisial
const foto = document.getElementById('foto');
foto.addEventListener('error', () => {
  const s = document.createElement('span');
  s.className = 'initials';
  s.textContent = 'MR';
  foto.replaceWith(s);
});

// Mark reveal targets (cards, headers, stats) so they animate in
document.querySelectorAll('.sec-header, .project, .stat-card, .skill-card, .contact-item').forEach(el => {
  el.classList.add('reveal');
});

// Reveal-on-scroll untuk elemen .reveal
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('active');
      revealObserver.unobserve(en.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

// Add stagger delay based on index
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i * 60, 300)}ms`;
  revealObserver.observe(el);
});
