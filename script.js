/* Shared script for every page. Needs data.js loaded first.
   It injects the navbar/footer/effects, then runs only the features
   whose elements exist on the current page. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const page = document.body.dataset.page || 'home';
const initials = PROFILE.name.split(' ').map(w => w[0]).join('');

/* ===== Shell: curtain, background, cursor, navbar, footer ===== */
const NAV = [['about', 'About'], ['skills', 'Skills'], ['education', 'Education'], ['project', 'Project'], ['contact', 'Contact']];
document.body.insertAdjacentHTML('afterbegin', `
<div class="curtain" id="curtain"></div><canvas id="bg" aria-hidden="true"></canvas>
<div class="cursor-dot" id="dot"></div><div class="cursor-ring" id="ring"></div>
<header class="nav glass"><a href="index.html" class="logo">${initials}<span>.</span></a>
<nav id="menu" aria-label="Main">${NAV.map(([k, l]) => `<a href="${k}.html" class="${k === page ? 'active' : ''}">${l}</a>`).join('')}</nav>
<button id="theme" class="icon-btn" aria-label="Toggle theme">◐</button>
<button id="burger" class="icon-btn burger" aria-label="Open menu">☰</button></header>`);
document.body.insertAdjacentHTML('beforeend',
  `<footer>© 2026 ${PROFILE.name}. Built with HTML, CSS and JavaScript.</footer><button id="top" class="to-top" aria-label="Back to top">↑</button>`);

/* ===== Page transition: curtain wipes in before leaving ===== */
const curtain = $('#curtain');
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a || a.target || e.metaKey || e.ctrlKey) return;
  const u = new URL(a.href, location);
  if (!/^(file:|https?:)$/.test(u.protocol) || u.pathname === location.pathname) return;
  e.preventDefault(); curtain.classList.add('leave');
  setTimeout(() => (location.href = a.href), 500);
});
addEventListener('pageshow', e => { if (e.persisted) curtain.style.cssText = 'animation:none;transform:scaleY(0)'; });

/* ===== Profile data -> elements; photo fallbacks ===== */
$$('[data-photo]').forEach(i => (i.src = PROFILE.photo));
$$('[data-link]').forEach(a => {
  const k = a.dataset.link;
  a.href = k === 'email' ? 'mailto:' + PROFILE.email : PROFILE[k];
  a.innerHTML = `<b>${k === 'email' ? 'Email' : k === 'github' ? 'GitHub' : 'LinkedIn'}</b><small>${k === 'email' ? PROFILE.email : PROFILE[k].replace('https://', '')}</small>`;
  if (k !== 'email') { a.target = '_blank'; a.rel = 'noopener'; }
});
$$('[data-name]').forEach(el => (el.textContent = PROFILE.name));
$$('[data-role]').forEach(el => (el.textContent = PROFILE.role));
document.addEventListener('error', e => {           // missing image -> graceful fallback
  const t = e.target; if (t.tagName !== 'IMG') return;
  if ('photo' in t.dataset) t.replaceWith(Object.assign(document.createElement('div'), { className: 'ph', textContent: initials }));
  else t.remove();
}, true);

/* ===== Skills page: grouped animated rings ===== */
if ($('#skillGrid')) {
  const cats = [...new Set(SKILLS.map(s => s.c))];
  $('#skillGrid').innerHTML = '<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="g"><stop offset="0" stop-color="#7c3aed"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs></svg>' +
    cats.map(c => `<h3 class="skcat">${c}</h3><div class="skills">${SKILLS.filter(s => s.c === c).map(s => `
    <div class="skill glass reveal" tabindex="0" data-v="${s.v}"><svg viewBox="0 0 100 100"><circle class="t" cx="50" cy="50" r="42"/><circle class="v" cx="50" cy="50" r="42"/></svg>
    <span class="pct">${s.v}%</span><h3>${s.n}</h3><p>${s.d}</p></div>`).join('')}</div>`).join('');
  $$('.skill').forEach(s => s.addEventListener('click', () => s.classList.toggle('open'))); // tap on mobile
}

/* ===== Projects page: cards with reference photos + 3D tilt ===== */
if ($('#projGrid')) {
  $('#projGrid').innerHTML = PROJECTS.map(p => `<article class="proj glass reveal">
  <div class="img"><div style="background:${p.g}">${p.e}</div><img src="${p.img}" alt="${p.t} screenshot" loading="lazy"></div>
  <div class="body"><h3>${p.t}</h3><p>${p.d}</p><div class="stack">${p.s.map(x => `<span>${x}</span>`).join('')}</div>
  <div class="pbtn">${p.live ? `<a class="btn primary" href="${p.live}" target="_blank" rel="noopener">View Project</a>` : ''}${p.code ? `<a class="btn ghost" href="${p.code}" target="_blank" rel="noopener">GitHub</a>` : ''}</div></div></article>`).join('');
  $$('.proj').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 14 + 'deg');
      c.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 14 + 'deg');
    });
    c.addEventListener('mouseleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });
}

/* ===== Hero: name reveal, typing, resume download ===== */
const nm = $('#name');
$$('[data-initials]').forEach(el => (el.textContent = initials));
if (nm) {
  nm.textContent = PROFILE.name; nm.setAttribute('aria-label', PROFILE.name);
  let k = 0;   // letters animate one by one, but each word stays on one line
  nm.innerHTML = nm.textContent.split(' ').map(w => `<span class="wd">${[...w].map(c => `<span class="ch" style="animation-delay:${1 + k++ * 0.05}s">${c}</span>`).join('')}</span>`).join(' ');
  const el = $('#typed'); let w = 0, i = 0, del = false;
  (function tick() {
    const word = TYPED[w]; el.textContent = word.slice(0, del ? --i : ++i);
    let wait = del ? 40 : 90;
    if (!del && i === word.length) { del = true; wait = 1400; } else if (del && i === 0) { del = false; w = (w + 1) % TYPED.length; wait = 300; }
    setTimeout(tick, wait);
  })();
}
/* ===== About page: words revealed while scrolling ===== */
const lead = $('#lead'); let words = [];
if (lead) { lead.innerHTML = lead.textContent.split(' ').map(w => `<span class="word">${w}</span>`).join(' '); words = $$('.word'); }
function revealWords() {
  if (!lead) return;
  const r = lead.getBoundingClientRect(), vh = innerHeight;
  const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
  words.forEach((w, i) => w.classList.toggle('in', i / words.length < p));
}

/* ===== Scroll reveal, skill rings, counters ===== */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target; el.classList.add('in'); io.unobserve(el);
  if (el.dataset.v) $('.v', el).style.strokeDashoffset = 264 - 264 * el.dataset.v / 100;
}), { threshold: 0.2 });
$$('.reveal').forEach(el => io.observe(el));
const counter = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, end = +el.dataset.count, t0 = performance.now();
  (function step(t) { const k = Math.min(1, (t - t0) / 1800); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
  counter.unobserve(el);
}), { threshold: 0.6 });
$$('[data-count]').forEach(el => counter.observe(el));

/* ===== Navbar menu, theme, back-to-top ===== */
$('#burger').onclick = () => $('#menu').classList.toggle('open');
try { root.dataset.theme = localStorage.getItem('theme') || 'dark'; } catch (e) {}
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
};
$('#top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
addEventListener('scroll', () => { $('#top').classList.toggle('show', scrollY > 600); revealWords(); }, { passive: true });
revealWords();

/* ===== Custom cursor + magnetic buttons ===== */
if (matchMedia('(pointer:fine)').matches) {
  const dot = $('#dot'), ring = $('#ring'); let x = 0, y = 0, rx = 0, ry = 0;
  addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; dot.style.transform = `translate(${x}px,${y}px)`; });
  (function follow() { rx += (x - rx) * 0.15; ry += (y - ry) * 0.15; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(follow); })();
  document.addEventListener('mouseover', e => ring.classList.toggle('big', !!e.target.closest('a,button,.skill,.proj,.badge,.tile,input,textarea')));
  $$('.magnetic').forEach(b => {
    b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`; });
    b.addEventListener('mouseleave', () => (b.style.transform = ''));
  });
}

/* ===== Particle background ===== */
(function () {
  const cv = $('#bg'), ctx = cv.getContext('2d'); let W, H, pts = [], run = true;
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; pts = Array.from({ length: Math.min(70, W / 18 | 0) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 })); };
  size(); addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => { run = !document.hidden; if (run) draw(); });
  function draw() {
    if (!run) return;
    ctx.clearRect(0, 0, W, H);
    const c = root.dataset.theme === 'light' ? '90,60,200' : '140,120,255';
    pts.forEach((p, i) => {
      p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H;
      ctx.fillStyle = `rgba(${c},.8)`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(p.x - pts[j].x, p.y - pts[j].y);
        if (d < 120) { ctx.strokeStyle = `rgba(${c},${.25 * (1 - d / 120)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ===== Contact form validation (front end only) ===== */
if ($('#form')) {
  const rules = {
    fn: v => v.trim().length >= 2 || 'Enter your name (2+ characters).',
    fe: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email like you@example.com.',
    fm: v => v.trim().length >= 10 || 'Message needs at least 10 characters.'
  };
  const check = id => { const i = $('#' + id), r = rules[id](i.value), f = i.parentElement; f.classList.toggle('err', r !== true); $('small', f).textContent = r === true ? '' : r; return r === true; };
  Object.keys(rules).forEach(id => $('#' + id).addEventListener('input', () => check(id)));
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    if (Object.keys(rules).map(check).every(Boolean)) {
      const n = $('#fn').value.trim(), m = $('#fm').value.trim(), f = $('#fe').value.trim();
      location.href = 'mailto:' + PROFILE.email + '?subject=' + encodeURIComponent('Portfolio message from ' + n) +
        '&body=' + encodeURIComponent(m + '\n\n' + n + ' (' + f + ')');
      $('#ok').classList.add('show'); e.target.reset();
      setTimeout(() => $('#ok').classList.remove('show'), 6000);
    }
  });
}
