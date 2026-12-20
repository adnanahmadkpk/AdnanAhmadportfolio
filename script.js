/* Loader */
window.addEventListener('load', () => setTimeout(() => document.getElementById('loader').classList.add('hide'), 500));

/* Year */
document.getElementById('year').textContent = new Date().getFullYear();

/* Typing effect */
(() => {
  const words = ['SEO Executive', 'On-Page & Technical SEO Specialist', 'Link Building Expert', 'Organic Growth Strategist'];
  const el = document.getElementById('typed');
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  })();
})();

/* Nav: scroll state, progress bar, active link, mobile menu */
const nav = document.getElementById('nav');
const progress = document.getElementById('progress');
const links = document.querySelectorAll('.nav-links a:not(.btn)');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 40);
  const h = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (scrollY / h * 100) + '%';
  let cur = -1;
  sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 160) cur = i; });
  links.forEach((a, i) => a.classList.toggle('active', i === cur));
}, { passive: true });

const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => { burger.classList.toggle('open'); navLinks.classList.toggle('open'); });
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('open'); navLinks.classList.remove('open'); }));

/* Scroll reveal + counters + skill bars */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('in');
    el.querySelectorAll('[data-w]').forEach(b => b.style.width = b.dataset.w + '%');
    const num = el.querySelector('[data-count]');
    if (num) {
      const end = +num.dataset.count; let n = 0;
      const t = setInterval(() => { n++; num.textContent = n; if (n >= end) clearInterval(t); }, 180);
    }
    io.unobserve(el);
  });
}, { threshold: .15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 90 + 'ms';
  io.observe(el);
});

/* Cursor glow */
const glow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });

/* 3D tilt on cards */
if (matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });
}

/* Particle background */
(() => {
  const cv = document.getElementById('bg-canvas'), ctx = cv.getContext('2d');
  let W, H, pts = [];
  const resize = () => {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    pts = Array.from({ length: Math.min(70, Math.floor(W / 20)) }, () => ({
      x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
    }));
  };
  resize(); addEventListener('resize', resize);
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.fillStyle = 'rgba(255,159,67,.7)';
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) { ctx.strokeStyle = `rgba(255,159,67,${.12 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
    });
    requestAnimationFrame(draw);
  })();
})();

/* Gallery: load screenshots, keep placeholder if file is missing, lightbox */
const lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img');
document.querySelectorAll('.shot').forEach(fig => {
  const img = new Image();
  img.alt = fig.querySelector('figcaption').textContent;
  img.loading = 'lazy';
  img.onload = () => { fig.prepend(img); fig.addEventListener('click', () => { lbImg.src = img.src; lbImg.alt = img.alt; lb.classList.add('open'); }); };
  img.onerror = () => fig.classList.add('empty');
  img.src = fig.dataset.src;
});
lb.addEventListener('click', () => lb.classList.remove('open'));
addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });

/* Contact form -> WhatsApp */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const n = fName.value.trim(), m = fMsg.value.trim(), em = fEmail.value.trim();
  const text = `Hi Adnan, I'm ${n} (${em}).\n\n${m}`;
  window.open('https://wa.me/923409093430?text=' + encodeURIComponent(text), '_blank');
});
