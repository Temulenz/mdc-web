/* ==========================================================
   ХӨГЖЛИЙН ТӨЛӨӨ ӨГӨГДӨЛ — сайтын функцууд
   Функц бүр тусдаа хэсэгт бичигдсэн (доорх гарчгийг харна уу):
     1. Загвар (theme) сонгогч
     2. Гар утасны цэс
     3. Hero солонгон тууз (canvas анимаци)
     4. Төслийн ангиллын шүүлтүүр
     5. Төслийн сүлжээ зураг (canvas)
     6. Уулзалтын жагсаалт ба он солих
     7. Тоон үзүүлэлтийн анимаци
     8. Үүсгэн байгуулагч — "Дэлгэрэнгүй"
     9. Холбоо барих маягт (шалгалт)
    10. Цэсний идэвхтэй хэсэг
   ========================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. Загвар: бараан хар-хөх ---------- */
function initThemePicker() {
  document.documentElement.dataset.theme = 'spectrum';
  try { localStorage.removeItem('mdc-theme'); } catch (e) { /* хувийн горим */ }
}

/* ---------- 2. Гар утасны цэс ---------- */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Цэс хаах' : 'Цэс нээх');
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
}

/* ---------- 3. Hero: "mdc" логоноос бүтэх хөдөлгөөнт сүлжээ ----------
   Цэгүүд тархай байдлаас нийлж лого болно. Эргэн тойронд чөлөөт цэгүүд хөвж,
   логотой шугамаар холбогдоно. Хулгана ойртоход цэгүүд зайлж, буцаж нийлнэ. */
const LOGO_COLORS = ['#FFD040', '#00E0F0', '#6090FF', '#FF00FF', '#00F0B4'];
// Логоны зураас (200×92 талбайд): m-ийн 2 нум, d-ийн тойрог ба иш, c-ийн нум
const LOGO_STROKES = [
  { d: 'M14 78V48a17 17 0 0 1 34 0v30', c: 0 },
  { d: 'M48 48a17 17 0 0 1 34 0v30', c: 1 },
  { d: 'M132 58a18 18 0 1 1 -36 0a18 18 0 1 1 36 0', c: 2 },
  { d: 'M132 14v64', c: 0 },
  { d: 'M184 46a19 19 0 1 0 0 26', c: 3 },
];
const LOGO_DOTS = [{ x: 48, y: 42, c: 4 }, { x: 184, y: 72, c: 4 }, { x: 132, y: 14, c: 1 }];

function initLogoField() {
  const canvas = document.getElementById('heroFx');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, t = 0, running = true, rafId = 0;
  let parts = [], nodes = [];
  const mouse = { x: -9999, y: -9999 };

  const rand = (a, b) => a + Math.random() * (b - a);

  function samplePoints() {
    const mobile = w < 900;
    const s = mobile ? Math.min(w * 0.78 / 200, 2.4) : Math.min(w * 0.4 / 200, h * 0.5 / 92);
    const ox = mobile ? (w - 200 * s) / 2 : w * 0.53;
    const oy = mobile ? h * 0.08 : (h - 92 * s) / 2 - h * 0.04;
    const off = document.createElement('canvas');
    off.width = Math.ceil(w); off.height = Math.ceil(h);
    const o = off.getContext('2d', { willReadFrequently: true });
    const step = Math.max(5, Math.round(s * 2.6));
    const pts = [];
    const take = (c) => {
      const data = o.getImageData(0, 0, off.width, off.height).data;
      for (let y = 0; y < off.height; y += step) {
        for (let x = (y / step) % 2 ? step / 2 : 0; x < off.width; x += step) {
          if (data[(y * off.width + Math.floor(x)) * 4 + 3] > 128) pts.push({ x, y, c });
        }
      }
      o.clearRect(0, 0, off.width, off.height);
    };
    o.lineCap = 'round'; o.lineJoin = 'round';
    LOGO_STROKES.forEach((st) => {
      o.setTransform(s, 0, 0, s, ox, oy);
      o.lineWidth = 18; o.strokeStyle = '#fff';
      o.stroke(new Path2D(st.d));
      o.setTransform(1, 0, 0, 1, 0, 0);
      take(st.c);
    });
    LOGO_DOTS.forEach((d) => {
      o.setTransform(s, 0, 0, s, ox, oy);
      o.beginPath(); o.arc(d.x, d.y, 7.5, 0, Math.PI * 2); o.fillStyle = '#fff'; o.fill();
      o.setTransform(1, 0, 0, 1, 0, 0);
      take(d.c);
    });
    return { pts, s };
  }

  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const { pts, s } = samplePoints();
    const r = Math.max(1.6, s * 0.85);
    parts = pts.map((p) => ({
      hx: p.x, hy: p.y,
      x: prefersReducedMotion ? p.x : rand(-w * 0.1, w * 1.1),
      y: prefersReducedMotion ? p.y : rand(-h * 0.1, h * 1.1),
      vx: 0, vy: 0, c: LOGO_COLORS[p.c], r: r * rand(0.75, 1.15), ph: rand(0, Math.PI * 2),
    }));
    const n = w < 900 ? 22 : 46;
    nodes = Array.from({ length: n }, () => ({
      x: rand(w * (w < 900 ? 0 : 0.35), w), y: rand(0, h),
      vx: rand(-0.25, 0.25), vy: rand(-0.25, 0.25), c: LOGO_COLORS[Math.floor(rand(0, 5))],
    }));
  }

  function step() {
    // логоны цэгүүд: гэр рүүгээ пүрш шиг татагдана, хулганаас зайлна
    for (const p of parts) {
      const tx = p.hx + Math.sin(t * 0.9 + p.ph) * 0.9;
      const ty = p.hy + Math.cos(t * 0.7 + p.ph) * 0.9;
      p.vx += (tx - p.x) * 0.018; p.vy += (ty - p.y) * 0.018;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 110 * 110) { const f = (1 - Math.sqrt(d2) / 110) * 2.4; const d = Math.sqrt(d2) || 1; p.vx += dx / d * f; p.vy += dy / d * f; }
      p.vx *= 0.86; p.vy *= 0.86; p.x += p.vx; p.y += p.vy;
    }
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    // чөлөөт цэгүүдийн хоорондын шугам
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 150) { ctx.strokeStyle = `rgba(166,174,192,${(1 - d / 150) * 0.22})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
    }
    // чөлөөт цэгээс логонд хүрэх шугам — "өгөгдөл биднийг холбодог"
    for (const n of nodes) {
      let best = null, bd = 130;
      for (let k = 0; k < parts.length; k += 3) {
        const p = parts[k]; const d = Math.hypot(n.x - p.x, n.y - p.y);
        if (d < bd) { bd = d; best = p; }
      }
      if (best) {
        ctx.strokeStyle = best.c; ctx.globalAlpha = (1 - bd / 130) * 0.55;
        ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(best.x, best.y); ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
    ctx.globalCompositeOperation = 'lighter';
    for (const p of parts) {
      ctx.fillStyle = p.c; ctx.globalAlpha = 0.78;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (const n of nodes) {
      ctx.fillStyle = n.c; ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(n.x, n.y, 2.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  function loop() {
    if (!running) return;
    t += 0.016;
    step(); draw();
    rafId = requestAnimationFrame(loop);
  }

  window.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  }, { passive: true });
  canvas.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { build(); if (prefersReducedMotion) draw(); }, 150);
  });

  build();
  if (prefersReducedMotion) { draw(); return; }
  new IntersectionObserver(([entry]) => {
    running = entry.isIntersecting;
    cancelAnimationFrame(rafId);
    if (running) loop();
  }).observe(canvas);
}

/* ---------- 4. Төслийн ангиллын шүүлтүүр ---------- */
function initProjectFilter() {
  const chips = document.querySelectorAll('#projectFilters .chip');
  const projects = document.querySelectorAll('#projectGrid .project');
  const empty = document.getElementById('projectEmpty');

  chips.forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => c.classList.toggle('is-active', c === chip));
    let visible = 0;
    projects.forEach((p) => {
      const show = f === 'all' || p.dataset.cat === f;
      p.classList.toggle('is-hidden', !show);
      if (show) visible++;
    });
    empty.hidden = visible > 0;
  }));
}

/* ---------- 5. Төслийн сүлжээ зураг ---------- */
function drawNetwork(canvas) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // давтагдах (seeded) санамсаргүй тоо — зураг дахин зурахад өөрчлөгдөхгүй
  let seed = Number(canvas.dataset.seed) || 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const colors = ['#FFD040', '#00F0B4', '#00E0F0', '#6090FF', '#FF00FF'];
  const nodes = Array.from({ length: 70 }, () => ({
    x: rand() * w, y: rand() * h, r: 1.5 + rand() * 5, c: colors[Math.floor(rand() * colors.length)],
  }));

  ctx.fillStyle = '#1A2132';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(94, 214, 224, .28)';
  ctx.lineWidth = 0.7;
  const maxD = Math.max(w, h) * 0.16;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      if (Math.hypot(a.x - b.x, a.y - b.y) < maxD) {
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
  }
  nodes.forEach((n) => {
    ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = n.c; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
  });
}

function initNetworks() {
  const canvases = document.querySelectorAll('canvas.network');
  const redraw = () => canvases.forEach(drawNetwork);
  redraw();
  window.addEventListener('resize', redraw);
}

/* ---------- 6. Уулзалтын жагсаалт ба он солих ---------- */
const MEETUPS = {
  2023: [
    ['Г.Амарсанаа', 'Нээлттэй өгөгдлийн сайн туршлага: МУИС-ийн жишээ'],
    ['Б.Дэлгэрмаа', 'Нийгмийн асуудлыг шийдвэрлэх өгөгдөлд түшиглэсэн төслийг санаачлах, удирдах жор'],
    ['Ю.Буд', 'Өгөгдлөөр түүх өгүүлэхэд data infrastructure яагаад чухал вэ?'],
    ['Сэтгүүлчдийн уулзалт', 'ТӨК-ийн өгөгдөлд нэвтрэхүй'],
    ['Исаак Ким', 'Ухаалаг хот ба нээлттэй өгөгдөл'],
    ['З.Туяа', 'Хот төлөвлөлтөд дататай оролцъё'],
    ['Чөлөөт уулзалт', 'Нэтворкинг'],
    ['З.Цэлмэг, З.Энхбаяр', 'Нийслэлийн төсвийн өгөгдлийг шинжлэх туршлагаа хуваалцах нь'],
    ['Л.Бямбацэцэг', 'Орон зайн нээлттэй өгөгдлийг ашиглах нь'],
    ['Stefaan Verhulst', 'Data collaboration for public good'],
    ['С.Энхтүвшин', 'Өгөгдлийг шинжлэхэд анхаарах асуудлууд ба дата шинжээчийн үүрэг'],
    ['Жилийн уулзалт', 'Өгөгдлийн баялгийг бүтээх нь'],
  ],
  2024: [
    ['Samuel S Lee', 'Мянганы сорилтын корпорацын АНУ дахь төв оффисын дата аналитик'],
    ['Д.Бадамдаш', '“Монгол Улсын сонгууль 1992–2021” эмхэтгэлийн танилцуулга'],
    ['Simone Bocca', 'Data quality and interoperability: a methodology for knowledge graph construction'],
    ['Д.Цэрэнжав', 'Төрийн цахим платформууд дахь өгөгдлийн чанар, хүртээмж'],
    ['Гишүүдийн уулзалт', 'Чөлөөт уулзалт'],
    ['Э.Пүрэвдорж', 'Худалдааны салбар дахь их өгөгдөл ба хүнсний аюулгүй байдал'],
  ],
};

function renderMeetups(year) {
  const list = document.getElementById('meetupList');
  if (!list) return;
  list.replaceChildren(...MEETUPS[year].map(([who, title], i) => {
    const li = document.createElement('li');
    li.style.animationDelay = `${i * 30}ms`;
    const n = document.createElement('span');
    n.className = 'n';
    n.textContent = String(i + 1).padStart(2, '0');
    const body = document.createElement('div');
    const t = document.createElement('span');
    t.className = 't';
    t.textContent = title;
    const w = document.createElement('span');
    w.className = 'w';
    w.textContent = who;
    body.append(t, w);
    li.append(n, body);
    return li;
  }));
}

function initMeetups() {
  const tabs = document.querySelectorAll('#yearTabs [role="tab"]');
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
    renderMeetups(tab.dataset.year);
  }));
  renderMeetups('2023');
}

/* ---------- 7. Тоон үзүүлэлтийн анимаци ---------- */
function initCounters() {
  const nums = document.querySelectorAll('.stat-num[data-count]');
  const fmt = (n) => Number(n).toLocaleString('en-US');
  const finish = (el) => { el.textContent = fmt(el.dataset.count) + (el.dataset.suffix || ''); };
  if (prefersReducedMotion || !('IntersectionObserver' in window)) { nums.forEach(finish); return; }

  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    io.unobserve(entry.target);
    const el = entry.target;
    const target = Number(el.dataset.count);
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / 1400, 1);
      el.textContent = fmt(Math.round(target * (1 - (1 - p) ** 3))) + (p === 1 ? (el.dataset.suffix || '') : '');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.4 });
  nums.forEach((n) => io.observe(n));
}

/* ---------- 8. Үүсгэн байгуулагч — "Дэлгэрэнгүй" ---------- */
function initFounderToggles() {
  document.querySelectorAll('.founder .more').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.parentElement.querySelector('.more-text');
      const open = text.hidden;
      text.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Хураах' : 'Дэлгэрэнгүй';
    });
  });
}

/* ---------- 9. Холбоо барих маягт ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const error = document.getElementById('formError');
  const success = document.getElementById('formSuccess');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    success.hidden = true;
    const problems = [];
    form.querySelectorAll('[required]').forEach((field) => {
      const bad = !field.value.trim() || (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
      field.classList.toggle('is-invalid', bad);
      field.setAttribute('aria-invalid', String(bad));
      if (bad) problems.push(field.closest('label').firstChild.textContent.trim());
    });

    if (problems.length) {
      error.textContent = `Дараах талбарыг зөв бөглөнө үү: ${problems.join(', ')}.`;
      error.hidden = false;
      form.querySelector('.is-invalid').focus();
      return;
    }
    error.hidden = true;
    // TODO: жинхэнэ илгээх хаяг (и-мэйл сервис эсвэл Google Form) холбох
    form.reset();
    success.hidden = false;
  });
}

/* ---------- 10. Цэсний идэвхтэй хэсэг ---------- */
function initActiveNav() {
  const links = [...document.querySelectorAll('#mainNav a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  // дэлгэцийн 40%-ийн шугамыг давсан хамгийн сүүлийн хэсгийг идэвхтэй гэж үзнэ
  const update = () => {
    const line = window.innerHeight * 0.4;
    let current = null;
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) current = s.id; });
    links.forEach((a) => a.classList.toggle('is-current', current !== null && a.getAttribute('href') === `#${current}`));
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ---------- 11. Сэдвийн тууз — жагсаалтыг давхарлаж тасралтгүй гүйлгэнэ ---------- */
function initTicker() {
  const track = document.querySelector('.ticker-track');
  if (!track) return;
  const copy = track.firstElementChild.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  track.append(copy);
}

/* ---------- 12. Гүйлгэхэд хэсгүүд гарч ирэх ---------- */
function initReveal() {
  const groups = [
    '.section-head', '.project', '.stats .stat', '.row-list li', '.split > *', '.cta-band',
    '.vm-card', '.values li', '.founder', '.contact-grid > *', '.h2', '.meetup-list', '.prose > *', '.next-project', '.chart', '.figure',
    '[data-reveal]',
  ];
  const els = [];
  groups.forEach((sel) => document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--d', `${Math.min(i, 5) * 0.08}s`);
    els.push(el);
  }));
  if (prefersReducedMotion || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach((el) => io.observe(el));
}

/* ---------- 13. Толгой: доош гүйлгэхэд нуугдаж, дээш гүйлгэхэд гарна ---------- */
function initHeaderHide() {
  const header = document.querySelector('.site-header');
  let last = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const nav = document.getElementById('mainNav');
    const menuOpen = nav && nav.classList.contains('is-open');
    header.classList.toggle('is-hidden', y > last && y > 160 && !menuOpen);
    last = y;
  }, { passive: true });
}

/* ---------- 13. Карт: хулганы араас гэрэлтэх ---------- */
function initSpotlight() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest && e.target.closest('.ui-card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* ---------- Эхлүүлэх ---------- */
initThemePicker();
initMobileMenu();
initLogoField();
initProjectFilter();
initNetworks();
initMeetups();
initCounters();
initFounderToggles();
initContactForm();
initActiveNav();
initTicker();
initReveal();
initHeaderHide();
initSpotlight();
