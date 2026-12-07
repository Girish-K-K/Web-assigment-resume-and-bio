/* Shared script for every biodata page. Needs bio-data.js loaded first.
   Each page is an empty shell; this file builds the navbar, the page content and the PDF. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const PAGES = [['home', 'index.html', 'Home'], ['about', 'about.html', 'About Me'], ['family', 'family.html', 'Family Tree'], ['education', 'education.html', 'Education'], ['skills', 'skills.html', 'Skills'], ['projects', 'projects.html', 'Projects'], ['achievements', 'achievements.html', 'Achievements'], ['hobbies', 'hobbies.html', 'Hobbies'], ['objective', 'objective.html', 'Career Objective'], ['strengths', 'strengths.html', 'Strengths'], ['declaration', 'declaration.html', 'Declaration'], ['download', 'download.html', 'Download PDF']];
const key = document.body.dataset.page || 'home';
const idx = Math.max(0, PAGES.findIndex(p => p[0] === key));
const initials = BIO.name.split(' ').map(w => w[0]).join('');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const v = x => /^Add /.test(x) ? `<span class="todo">${esc(x)}</span>` : esc(x);

/* ===== Page content ===== */
const R = {
  home: () => `<section class="hero"><div class="orb o1"></div><div class="orb o2"></div>
    <div class="hero-text"><p class="hello">Hello, I'm</p><h1 id="name">${esc(BIO.name)}!</h1>
    <p class="head grad">${esc(BIO.headline)}</p><p class="sub">${esc(BIO.welcome)}</p>
    <div class="btns"><a href="about.html" class="btn primary magnetic">Explore My Page</a><a href="${BIO.resume}" target="_blank" rel="noopener" class="btn ghost magnetic">Download Resume</a></div></div>
    <div class="avatar" aria-hidden="true"><div class="ring r1"></div><div class="ring r2"></div>
    <img class="core" data-photo src="${BIO.photo}" alt="${esc(BIO.name)}">
    <span class="chip c1">&lt;/&gt;</span><span class="chip c2">{ }</span><span class="chip c3">JS</span></div></section>`,

  about: () => { const a = BIO.about; return `<div class="about-grid reveal"><img class="ab-photo" data-photo data-big src="${BIO.photo}" alt="${esc(BIO.name)}">
    <div class="details glass">${[['Full Name', a.fullName], ['Date of Birth', a.dob], ['Gender', a.gender], ['Nationality', a.nationality], ['Location', a.location]].map(([k, x]) => `<div class="drow"><span>${k}</span><b>${v(x)}</b></div>`).join('')}</div></div>
    <div class="intro glass reveal"><h3>Personal Introduction</h3><p>${esc(a.intro)}</p></div>`; },

  family: () => { const f = BIO.family, node = (p, me) => `<div class="fnode glass${me ? ' me' : ''}"><small>${esc(p.rel)}</small><b>${v(p.name)}</b></div>`;
    const row = (arr, join) => `<div class="frow">${arr.map(p => node(p)).join(join || '')}</div>`;
    const parents = `<div class="frow">${node(f.parents[0])}<span class="hline"></span>${f.parents[1] ? node(f.parents[1]) : ''}</div>`;
    return `<div class="ftree reveal">${f.grandparents.length ? row(f.grandparents) + '<span class="vline"></span>' : ''}${parents}<span class="vline"></span>
    <div class="frow">${node({ rel: 'Me', name: BIO.name }, true)}${f.siblings.map(p => node(p)).join('')}</div></div>`; },

  education: () => `<div class="timeline">${BIO.education.map(e => `<div class="tl reveal"><span class="dot"></span><div class="glass"><time>${esc(e.y)}</time><h3>${esc(e.t)}</h3><p>${esc(e.d)}</p></div></div>`).join('')}</div>`,

  skills: () => BIO.skills.map(g => `<h3 class="skcat">${esc(g.c)}</h3><div class="chips reveal">${g.l.map(x => `<span>${esc(x)}</span>`).join('')}</div>`).join(''),

  projects: () => `<div class="grid">${BIO.projects.map(p => `<div class="card glass reveal"><span class="em">${p.e}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div>`).join('')}</div>`,

  achievements: () => `<div class="grid">${BIO.achievements.map(p => `<div class="card glass reveal"><span class="em">${p.e}</span><h3>${v(p.t)}</h3><p>${v(p.d)}</p></div>`).join('')}</div>`,

  hobbies: () => `<div class="grid">${BIO.hobbies.map(p => `<div class="card glass reveal"><span class="em">${p.e}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div>`).join('')}</div>`,

  objective: () => `<div class="quote glass reveal">${esc(BIO.objective)}</div>`,

  strengths: () => `<div class="grid">${BIO.strengths.map(p => `<div class="card glass reveal"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div>`).join('')}</div>`,

  declaration: () => { const d = BIO.declaration; return `<div class="decl glass reveal"><p>${esc(d.text)}</p>
    <div class="sign"><div><small>Place</small><b>${v(d.place)}</b><br><small>Date</small><b>${v(d.date)}</b></div>
    <div style="text-align:right"><small>Signature</small><b style="font-family:var(--display);font-size:1.2rem">${esc(BIO.name)}</b></div></div></div>`; },

  download: () => `<div class="dl-box glass noprint reveal"><h3>Your biodata is ready</h3>
    <p>Pick what you need. For the biodata, choose <b>Save as PDF</b> as the destination in the window that opens, then press Save.</p>
    <div class="btns" style="justify-content:center"><button class="btn primary magnetic" id="pdfBtn">⬇ Biodata PDF</button>
    <a class="btn ghost magnetic" href="${BIO.resume}" target="_blank" rel="noopener">⬇ Resume</a>
    <a class="btn ghost magnetic" href="${BIO.combined}" target="_blank" rel="noopener">⬇ Biodata + Resume (one PDF)</a></div></div>${docHTML()}`
};

/* ===== The printable biodata (also shown as a preview on the Download page) ===== */
function docHTML() {
  const a = BIO.about, f = BIO.family, S = (t, body) => `<section><h2>${t}</h2>${body}</section>`;
  const fam = [...f.grandparents, ...f.parents, ...f.siblings].map(p => `<tr><td>${esc(p.rel)}</td><td>${v(p.name)}</td></tr>`).join('');
  return `<article class="paper" id="doc"><header class="p-head"><img data-photo src="${BIO.photo}" alt=""><div>
    <h1>${esc(BIO.name)}</h1><p><b>${esc(BIO.headline)}</b></p><p class="p-sm">${esc(BIO.email)} &nbsp;|&nbsp; ${esc(BIO.github.replace('https://', ''))}</p></div></header>
  ${S('Personal Details', `<table>${[['Full Name', a.fullName], ['Date of Birth', a.dob], ['Gender', a.gender], ['Nationality', a.nationality], ['Location', a.location]].map(([k, x]) => `<tr><td>${k}</td><td>${v(x)}</td></tr>`).join('')}</table><p style="margin-top:.4rem">${esc(a.intro)}</p>`)}
  ${S('Family', `<table>${fam}</table>`)}
  ${S('Education', BIO.education.map(e => `<div style="margin-bottom:.35rem"><div class="p-row">${esc(e.t)}<span>${esc(e.y)}</span></div><p>${esc(e.d)}</p></div>`).join(''))}
  ${S('Skills', `<table>${BIO.skills.map(g => `<tr><td>${esc(g.c)}</td><td>${esc(g.l.join(', '))}</td></tr>`).join('')}</table>`)}
  ${S('Projects', `<ul>${BIO.projects.map(p => `<li><b>${esc(p.t)}:</b> ${esc(p.d)}</li>`).join('')}</ul>`)}
  ${S('Achievements', `<ul>${BIO.achievements.map(p => `<li><b>${v(p.t)}:</b> ${v(p.d)}</li>`).join('')}</ul>`)}
  ${S('Hobbies', `<p>${esc(BIO.hobbies.map(h => h.t).join(', '))}.</p>`)}
  ${S('Career Objective', `<p>${esc(BIO.objective)}</p>`)}
  ${S('Strengths', `<ul>${BIO.strengths.map(p => `<li><b>${esc(p.t)}:</b> ${esc(p.d)}</li>`).join('')}</ul>`)}
  ${S('Declaration', `<p>${esc(BIO.declaration.text)}</p><div class="p-sign"><div><p>Place: ${v(BIO.declaration.place)}</p><p>Date: ${v(BIO.declaration.date)}</p></div><div style="text-align:right"><p>Signature</p><p><b>${esc(BIO.name)}</b></p></div></div>`)}</article>`;
}

/* ===== Shell: curtain, background, cursor, navbar, footer ===== */
document.body.insertAdjacentHTML('afterbegin', `
<div class="curtain" id="curtain"></div><canvas id="bg" aria-hidden="true"></canvas>
<div class="cursor-dot" id="dot"></div><div class="cursor-ring" id="ring"></div>
<header class="nav glass"><a href="index.html" class="logo">${initials}<span>.</span></a><span class="pg-now">${PAGES[idx][2]}</span>
<button id="theme" class="icon-btn" aria-label="Toggle theme">◐</button>
<button id="menuBtn" class="menu-btn" aria-expanded="false">☰ Menu</button>
<nav id="pages" class="pages glass" aria-label="Pages">${PAGES.map(([k, f, l]) => `<a href="${f}" class="${k === key ? 'active' : ''}">${l}</a>`).join('')}<a href="../index.html" class="back">← Back to my Portfolio</a></nav></header>
<main id="app"></main>`);
document.body.insertAdjacentHTML('beforeend', `<footer>© 2026 ${esc(BIO.name)} · Personal Biodata</footer><button id="top" class="to-top" aria-label="Back to top">↑</button>`);
$('#menuBtn').onclick = () => { const o = $('#pages').classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', o); };

/* ===== Build the page ===== */
const prev = PAGES[idx - 1], next = PAGES[idx + 1];
const pager = () => `<div class="pager noprint">${prev ? `<a class="btn ghost magnetic" href="${prev[1]}">← ${prev[2]}</a>` : '<span></span>'}<span>${idx + 1} / ${PAGES.length}</span>${next ? `<a class="btn primary magnetic" href="${next[1]}">Next: ${next[2]} →</a>` : `<a class="btn primary magnetic" href="index.html">Back to Home</a>`}</div>`;
$('#app').innerHTML = key === 'home' ? R.home() : `<section class="sec"><h2 class="title noprint">${PAGES[idx][2]}</h2>${R[key]()}${pager()}</section>`;
if ($('#pdfBtn')) $('#pdfBtn').onclick = () => print();
document.title = `${PAGES[idx][2]} | ${BIO.name}`;

const nm = $('#name');   // name letters rise one by one; each word stays on one line
if (nm) { let k = 0; nm.innerHTML = nm.textContent.split(' ').map(w => `<span class="wd">${[...w].map(c => `<span class="ch" style="animation-delay:${1 + k++ * 0.05}s">${c}</span>`).join('')}</span>`).join(' '); }
document.addEventListener('error', e => {   // missing photo -> initials circle
  const t = e.target; if (t.tagName !== 'IMG' || !('photo' in t.dataset)) return;
  t.replaceWith(Object.assign(document.createElement('div'), { className: 'ph' + ('big' in t.dataset ? ' big' : ''), textContent: initials }));
}, true);

/* ===== Page transition ===== */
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

/* ===== Scroll reveal, theme, back-to-top ===== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
$$('.reveal').forEach(el => io.observe(el));
try { root.dataset.theme = localStorage.getItem('theme') || 'dark'; } catch (e) {}
$('#theme').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {} };
$('#top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
addEventListener('scroll', () => $('#top').classList.toggle('show', scrollY > 600), { passive: true });

/* ===== Custom cursor + magnetic buttons ===== */
if (matchMedia('(pointer:fine)').matches) {
  const dot = $('#dot'), ring = $('#ring'); let x = 0, y = 0, rx = 0, ry = 0;
  addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; dot.style.transform = `translate(${x}px,${y}px)`; });
  (function follow() { rx += (x - rx) * 0.15; ry += (y - ry) * 0.15; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(follow); })();
  document.addEventListener('mouseover', e => ring.classList.toggle('big', !!e.target.closest('a,button,.card,.fnode')));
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
