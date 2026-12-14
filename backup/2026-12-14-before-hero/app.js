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

/* ---------- 1. Загвар (theme) сонгогч ---------- */
const THEMES = { spectrum: 'Спектр', indigo: 'Индиго', light: 'Цайвар' };

function applyTheme(name) {
  if (!THEMES[name]) name = 'spectrum';
  document.documentElement.dataset.theme = name;
  document.getElementById('themeLabel').textContent = THEMES[name];
  document.querySelectorAll('#themeMenu li').forEach((li) => {
    li.setAttribute('aria-selected', String(li.dataset.theme === name));
  });
  try { localStorage.setItem('mdc-theme', name); } catch (e) { /* хувийн горим */ }
  document.dispatchEvent(new CustomEvent('themechange', { detail: name }));
}

function initThemePicker() {
  const btn = document.getElementById('themeBtn');
  const menu = document.getElementById('themeMenu');
  const setOpen = (open) => { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };

  btn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(menu.hidden); });
  menu.addEventListener('click', (e) => {
    const li = e.target.closest('li[data-theme]');
    if (li) { applyTheme(li.dataset.theme); setOpen(false); btn.focus(); }
  });
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.target.click(); }
    if (e.key === 'Escape') { setOpen(false); btn.focus(); }
  });
  document.addEventListener('click', () => setOpen(false));

  let saved = 'spectrum';
  try { saved = localStorage.getItem('mdc-theme') || 'spectrum'; } catch (e) { /* noop */ }
  applyTheme(saved);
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

/* ---------- 3. Hero солонгон тууз ---------- */
function initRibbon() {
  const canvas = document.getElementById('ribbon');
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, t = 0, running = true, rafId = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const isLight = document.documentElement.dataset.theme === 'light';
    ctx.globalCompositeOperation = isLight ? 'multiply' : 'lighter';
    const x0 = w < 900 ? 0 : w * 0.34;     // туузны эхлэх цэг
    const span = w * 1.05 - x0;
    const LINES = 56;
    const STEPS = 90;
    ctx.lineWidth = 1;

    for (let j = 0; j < LINES; j++) {
      const k = j / (LINES - 1) - 0.5;      // -0.5 … 0.5 тууз доторх байрлал
      ctx.beginPath();
      for (let s = 0; s <= STEPS; s++) {
        const u = s / STEPS;
        const x = x0 + u * span;
        // голын муруй: зүүн дээрээс доош бууж, баруун дээш өгсөнө
        const d = 2 * u - 1.1;
        const cy = h * (0.08 + 0.7 * (1 - Math.min(d * d, 1)))
                 + Math.sin(u * 4 + t * 0.6) * h * 0.05;
        // туузны эргэлт (өргөн нь sin-ээр өөрчлөгдөнө)
        const width = h * 0.36 * Math.sin(u * 2.6 + t * 0.35 + 0.9);
        const y = cy + k * width;
        if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      const hue = (j * 4 + t * 12) % 360;
      const grad = ctx.createLinearGradient(x0, 0, x0 + span, 0);
      grad.addColorStop(0, `hsla(${hue + 180}, 85%, 60%, .0)`);
      grad.addColorStop(0.2, `hsla(${hue + 200}, 85%, 62%, .55)`);
      grad.addColorStop(0.5, `hsla(${hue + 290}, 85%, 62%, .55)`);
      grad.addColorStop(0.8, `hsla(${hue + 30}, 90%, 60%, .55)`);
      grad.addColorStop(1, `hsla(${hue + 160}, 85%, 60%, .55)`);
      ctx.strokeStyle = grad;
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function loop() {
    if (!running) return;
    t += 0.016;
    draw();
    rafId = requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener('resize', () => { resize(); draw(); });
  document.addEventListener('themechange', draw);

  if (prefersReducedMotion) { draw(); return; }

  // дэлгэцнээс гарахад анимацийг зогсооно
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
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const colors = ['#F6C445', '#6EE7B0', '#5ED6E0', '#9AA8D8'];
  const nodes = Array.from({ length: 70 }, () => ({
    x: rand() * w, y: rand() * h, r: 1.5 + rand() * 5, c: colors[Math.floor(rand() * colors.length)],
  }));

  ctx.fillStyle = '#16263D';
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
  const finish = (el) => { el.textContent = el.dataset.count + (el.dataset.suffix || ''); };
  if (prefersReducedMotion || !('IntersectionObserver' in window)) { nums.forEach(finish); return; }

  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    io.unobserve(entry.target);
    const el = entry.target;
    const target = Number(el.dataset.count);
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / 900, 1);
      el.textContent = Math.round(target * (1 - (1 - p) ** 3)) + (p === 1 ? (el.dataset.suffix || '') : '');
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
      const text = btn.nextElementSibling;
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

/* ---------- Эхлүүлэх ---------- */
initThemePicker();
initMobileMenu();
initRibbon();
initProjectFilter();
initNetworks();
initMeetups();
initCounters();
initFounderToggles();
initContactForm();
initActiveNav();
