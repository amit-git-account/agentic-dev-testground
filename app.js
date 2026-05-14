// ── Hamburger Menu ──────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Navbar scroll style ─────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 20) {
    nav.style.background = 'rgba(8,11,18,0.97)';
  } else {
    nav.style.background = 'rgba(8,11,18,0.8)';
  }
});

// ── Feature card glow on mousemove ─────────────
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width)  * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
  });
});

// ── Scroll-reveal animation ─────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.feature-card, .step, .stack-card, .tg-panel, .cta-card'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Inject reveal CSS
const style = document.createElement('style');
style.textContent = `
  .reveal {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.55s ease, transform 0.55s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .feature-card:nth-child(1).reveal { transition-delay: 0.05s; }
  .feature-card:nth-child(2).reveal { transition-delay: 0.12s; }
  .feature-card:nth-child(3).reveal { transition-delay: 0.18s; }
  .feature-card:nth-child(4).reveal { transition-delay: 0.05s; }
  .feature-card:nth-child(5).reveal { transition-delay: 0.12s; }
  .feature-card:nth-child(6).reveal { transition-delay: 0.18s; }
  .stack-card:nth-child(1).reveal { transition-delay: 0.03s; }
  .stack-card:nth-child(2).reveal { transition-delay: 0.07s; }
  .stack-card:nth-child(3).reveal { transition-delay: 0.10s; }
  .stack-card:nth-child(4).reveal { transition-delay: 0.13s; }
  .stack-card:nth-child(5).reveal { transition-delay: 0.16s; }
  .stack-card:nth-child(6).reveal { transition-delay: 0.19s; }
  .stack-card:nth-child(7).reveal { transition-delay: 0.22s; }
  .stack-card:nth-child(8).reveal { transition-delay: 0.25s; }
`;
document.head.appendChild(style);

// ── Animated terminal typing effect ────────────
const lines = document.querySelectorAll('.terminal-body .t-line');
lines.forEach((line, i) => {
  line.style.opacity = '0';
  line.style.transition = 'opacity 0.3s ease';
  setTimeout(() => { line.style.opacity = '1'; }, 300 + i * 280);
});

// ── CTA form ────────────────────────────────────
const ctaBtn = document.querySelector('.cta-btn');
const ctaInput = document.querySelector('.cta-input');

ctaBtn?.addEventListener('click', () => {
  const email = ctaInput?.value.trim();
  if (!email || !email.includes('@')) {
    ctaInput.style.borderColor = 'rgba(255,107,107,0.6)';
    ctaInput.placeholder = 'Please enter a valid email';
    setTimeout(() => {
      ctaInput.style.borderColor = '';
      ctaInput.placeholder = 'your@email.com';
    }, 2000);
    return;
  }
  ctaBtn.textContent = '🎉 You\'re on the list!';
  ctaBtn.style.background = 'linear-gradient(135deg,#00d4aa,#20c997)';
  ctaInput.value = '';
  ctaInput.placeholder = 'Thank you!';
  ctaInput.disabled = true;
  ctaBtn.disabled = true;
});

// ── Smooth parallax on hero orbs ───────────────
window.addEventListener('mousemove', e => {
  const { innerWidth: w, innerHeight: h } = window;
  const dx = (e.clientX / w - 0.5) * 30;
  const dy = (e.clientY / h - 0.5) * 30;
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  if (orb1) orb1.style.transform = `translate(${dx * 0.5}px, ${dy * 0.5}px)`;
  if (orb2) orb2.style.transform = `translate(${-dx * 0.4}px, ${-dy * 0.4}px)`;
});
