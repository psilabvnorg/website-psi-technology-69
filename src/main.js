import './style.css';
import Lenis from 'lenis';
import {
  T,
  PRODUCTS,
  LINES,
  ADDRESSES,
  FOUNDERS,
  TESTIMONIALS,
  STRATEGY,
  MARKET_STATS,
  PROBLEMS,
  CASE_STUDY,
  PROCESS,
  COMPONENTS,
  PROOF,
  ROADMAP,
  ENGINES,
  ADVANTAGES,
  MARKET_SIZE,
  FORECAST,
  USE_OF_FUNDS,
  ENGINEERS,
} from './content.js';
import { slideshowHTML, initSlideshows } from './slideshow.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- language ----------
const LS_KEY = 'psi-lang';
let lang = 'en';
try {
  const saved = localStorage.getItem(LS_KEY);
  // English by default; only the visitor's own earlier choice overrides it.
  if (saved === 'vi' || saved === 'en') lang = saved;
} catch (e) {
  /* storage blocked: default to EN */
}
let filter = 'all';

const t = (k) => T[lang][k] ?? T.en[k] ?? k;
const L = (b) => (typeof b === 'string' ? b : b[lang]);
const vnd = (n) => `${n.toLocaleString('vi-VN')} ₫`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function applyLang() {
  document.documentElement.lang = lang;
  document.title = t('meta.title');
  $('meta[name="description"]')?.setAttribute('content', t('meta.desc'));
  $$('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  renderLocs();
  renderDeck();
  renderLines();
  renderFilters();
  renderProducts();
  renderFounders();
  renderTestimonials();
}

function setLang(l) {
  lang = l;
  try {
    localStorage.setItem(LS_KEY, l);
  } catch (e) {
    /* ignore */
  }
  applyLang();
}

// ---------- renderers ----------
function renderLocs() {
  const html = ADDRESSES.map(
    (a, i) =>
      `<li><span class="c-k">${esc(t(a.key))}</span><span>${esc(a.text)}</span>${
        i === 2 ? ` <a class="maps" href="https://maps.app.goo.gl/xSj8SHUmgVqXiWc29" target="_blank" rel="noopener">${esc(t('contact.maps'))} ↗</a>` : ''
      }</li>`
  ).join('');
  $('#locs').innerHTML = html;
  $('#locs2').innerHTML = html;
}

const LINE_ICON = {
  move: '<path d="M5 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0M15 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0M9 17h6M7 15l2-7h5l3 7M14 8V5h3"/>',
  charge: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  drive: '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 11v2M7 10v4M11 10v4"/>',
  core: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/>',
};

function renderLines() {
  $('#lineGrid').innerHTML = Object.entries(LINES)
    .map(([id, l], i) => {
      const n = PRODUCTS.filter((p) => p.line === id).length;
      return `<button type="button" class="line-card" data-line="${id}" data-reveal style="--d:${i * 0.08}s">
        <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LINE_ICON[id]}</svg>
        <span class="line-name">PSI ${l.name}</span>
        <span class="line-label">${esc(L(l.label))}</span>
        <span class="line-desc">${esc(t('lines.' + id))}</span>
        <span class="line-count">${n} ${esc(n === 1 ? t('lines.count1') : t('lines.count'))} →</span>
      </button>`;
    })
    .join('');
  $$('.line-card').forEach((b) =>
    b.addEventListener('click', () => {
      filter = b.dataset.line;
      renderFilters();
      renderProducts();
      scrollToEl('#products');
    })
  );
  observeReveals();
}

function renderFilters() {
  const keys = ['all', ...Object.keys(LINES)];
  $('#filters').innerHTML = keys
    .map(
      (k) =>
        `<button type="button" class="pill" data-f="${k}" aria-pressed="${filter === k}">${
          k === 'all' ? esc(t('products.all')) : 'PSI ' + LINES[k].name
        }</button>`
    )
    .join('');
  $$('#filters .pill').forEach((b) =>
    b.addEventListener('click', () => {
      filter = b.dataset.f;
      renderFilters();
      renderProducts();
    })
  );
}

function renderProducts() {
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.line === filter);
  $('#prodGrid').innerHTML = list
    .map((p, i) => {
      const idx = PRODUCTS.indexOf(p) + 1;
      const specs = p.specs
        .map((s) => `<div><dt>${esc(s.v)}${L(s.u) ? `<small>${esc(L(s.u))}</small>` : ''}</dt><dd>${esc(L(s.l))}</dd></div>`)
        .join('');
      return `<article class="card" data-reveal style="--d:${(i % 3) * 0.08}s">
        ${slideshowHTML(p.imgs, {
          alt: esc(L(p.alt)),
          tag: `${String(idx).padStart(2, '0')} · PSI ${LINES[p.line].name}`,
          labels: { prev: esc(t('slide.prev')), next: esc(t('slide.next')), go: esc(t('slide.go')) },
        })}
        <div class="card-body">
          <h3>${esc(L(p.name))}</h3>
          <p class="tagline">${esc(L(p.tagline))}</p>
          <dl class="specs">${specs}</dl>
          <div class="card-foot">
            <div class="price"><span>${esc(t('products.price'))}</span><strong>${p.price ? vnd(p.price) : esc(t('products.quote'))}</strong></div>
            <a class="btn btn-sm btn-grad" href="https://m.me/tungxethovn" target="_blank" rel="noopener">${esc(
              p.price ? t('products.order') : t('products.getquote')
            )}</a>
          </div>
        </div>
      </article>`;
    })
    .join('');
  initSlideshows($('#prodGrid'));
  observeReveals();
}

// ---------- pitch-deck sections ----------
const usd = (k) => {
  // US$ thousands -> "$1.1M" / "$406k" in the visitor's number style
  const loc = lang === 'vi' ? 'vi-VN' : 'en-US';
  const f = (n, d) => n.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d });
  const a = Math.abs(k);
  const s = a >= 1000 ? `$${f(a / 1000, a >= 10000 ? 1 : 2)}M` : `$${f(a, 0)}k`;
  return k < 0 ? `−${s}` : s;
};

function renderDeck() {
  $('#strategyGrid').innerHTML = STRATEGY.map(
    (s, i) => `<article class="panel step" data-reveal style="--d:${i * 0.08}s">
      <span class="step-n">${i + 1}</span>
      <h4>${esc(L(s.k))}</h4>
      <p>${esc(L(s.d))}</p>
    </article>`
  ).join('');

  $('#marketStats').innerHTML = MARKET_STATS.map(
    (s, i) => `<div class="stat" data-reveal style="--d:${i * 0.08}s">
      <span class="stat-v">${esc(L(s.v))}</span>
      <span class="stat-d">${esc(L(s.d))}</span>
    </div>`
  ).join('');

  $('#problemGrid').innerHTML = PROBLEMS.map(
    (p, i) => `<article class="panel" data-reveal style="--d:${(i % 2) * 0.08}s">
      <h4>${esc(L(p.t))}</h4>
      <p>${esc(L(p.d))}</p>
    </article>`
  ).join('');

  $('#caseGrid').innerHTML = ['a', 'b']
    .map((k, i) => {
      const c = CASE_STUDY[k];
      return `<article class="panel${k === 'b' ? ' panel-grad' : ''}" data-reveal style="--d:${i * 0.08}s">
        <p class="c-k">${esc(L(c.k))}</p>
        <h4>${esc(L(c.t))}</h4>
        <ul class="dash">${c.items.map((x) => `<li>${esc(L(x))}</li>`).join('')}</ul>
      </article>`;
    })
    .join('');

  $('#processList').innerHTML = PROCESS.map(
    (p, i) => `<li><span class="proc-n">${String(i + 1).padStart(2, '0')}</span><b>${esc(L(p.t))}</b><span>${esc(L(p.d))}</span></li>`
  ).join('');

  $('#compGrid').innerHTML = COMPONENTS.map(
    (c, i) => `<article class="comp" data-reveal style="--d:${i * 0.08}s">
      <span class="comp-n">${String(i + 1).padStart(2, '0')}</span>
      <span class="badge ${c.status}">${esc(t(c.status === 'done' ? 'comp.done' : 'comp.dev'))}</span>
      <h4>${esc(L(c.name))}</h4>
      <p>${esc(L(c.d))}</p>
      <div class="comp-price"><span>${esc(t('comp.price'))}</span><strong>${c.price}</strong></div>
    </article>`
  ).join('');

  $('#proofStats').innerHTML = PROOF.map(
    (p, i) => `<div class="stat" data-reveal style="--d:${i * 0.08}s">
      <span class="stat-v">${esc(L(p.v))}</span>
      <span class="stat-d">${esc(L(p.d))}</span>
    </div>`
  ).join('');

  const head = `<div class="rm-row rm-head"><div class="rm-name">${esc(t('road.comp'))}</div>${ROADMAP.cols
    .map((c) => `<div><b>${esc(L(c.t))}</b><small>${esc(L(c.s))}</small></div>`)
    .join('')}</div>`;
  const rows = ROADMAP.rows
    .map(
      (r) => `<div class="rm-row"><div class="rm-name">${esc(L(r.name))}</div>${r.cells
        .map(
          (c, j) => `<div class="rm-cell ${c.state}"><small class="rm-col">${esc(L(ROADMAP.cols[j].t))}</small><b>${esc(
            L(c.t)
          )}</b>${c.d ? `<span>${esc(L(c.d))}</span>` : ''}</div>`
        )
        .join('')}</div>`
    )
    .join('');
  $('#roadmap').innerHTML = head + rows;

  $('#engineGrid').innerHTML = ENGINES.map(
    (e, i) => `<article class="panel${i ? ' panel-grad' : ''}" data-reveal style="--d:${i * 0.08}s">
      <p class="c-k">${esc(L(e.k))}</p>
      <h4>${esc(L(e.t))}</h4>
      <p>${esc(L(e.d))}</p>
      <div class="mini-stats">${e.stats
        .map((s) => `<div><strong>${esc(s.v)}</strong><span>${esc(L(s.l))}</span></div>`)
        .join('')}</div>
    </article>`
  ).join('');

  $('#advGrid').innerHTML = ADVANTAGES.map(
    (a, i) => `<article class="panel" data-reveal style="--d:${(i % 2) * 0.08}s">
      <p class="c-k">${esc(L(a.k))}</p>
      <h4>${esc(L(a.t))}</h4>
      <p>${esc(L(a.d))}</p>
    </article>`
  ).join('');

  $('#tamGrid').innerHTML = MARKET_SIZE.map(
    (m, i) => `<div class="tam-row" data-reveal style="--d:${i * 0.08}s; --w:${[100, 62, 34][i]}%">
      <span class="tam-ring" aria-hidden="true"></span>
      <div><span class="c-k">${esc(L(m.k))}</span><strong>${esc(L(m.v))}</strong><p>${esc(L(m.d))}</p></div>
    </div>`
  ).join('');

  const max = Math.max(...FORECAST.map((f) => f.rev));
  $('#fcBars').innerHTML =
    FORECAST.map(
      (f, i) => `<div class="bar" tabindex="0" style="--h:${((f.rev / max) * 100).toFixed(1)}%">
        <span class="bar-tip" role="tooltip"><b>${f.y}</b>${esc(t('fc.rev'))} ${usd(f.rev)}<br />${esc(t('fc.ebitda'))} ${usd(f.ebitda)}</span>
        ${i === 0 || i === FORECAST.length - 1 ? `<span class="bar-v">${usd(f.rev)}</span>` : ''}
        <i></i>
        <span class="bar-y">${f.y}</span>
      </div>`
    ).join('') +
    `<table class="sr-only"><caption>${esc(t('fc.sub'))}</caption><tr><th>${esc(t('fc.year'))}</th><th>${esc(
      t('fc.rev')
    )}</th><th>${esc(t('fc.ebitda'))}</th></tr>${FORECAST.map(
      (f) => `<tr><td>${f.y}</td><td>${usd(f.rev)}</td><td>${usd(f.ebitda)}</td></tr>`
    ).join('')}</table>`;

  $('#uofList').innerHTML = USE_OF_FUNDS.map(
    (u) => `<li style="--w:${((u.v / USE_OF_FUNDS[0].v) * 100).toFixed(1)}%"><span>${esc(L(u.l))}</span><b>$${u.v}k</b><i aria-hidden="true"></i></li>`
  ).join('');

  observeReveals();
}

// ---------- founders & testimonials ----------
function renderFounders() {
  $('#engineerGrid').innerHTML = ENGINEERS.map(
    (f, i) => `<article class="founder" data-reveal style="--d:${(i % 2) * 0.08}s">
      <span class="f-mono" aria-hidden="true"><img src="brand/psi-bieu-tuong-gradient.svg" alt="" width="40" height="48" /></span>
      <div>
        <h4>${esc(f.name)}</h4>
        <p class="f-role">${esc(L(f.role))}</p>
        <p class="f-bio">${esc(L(f.bio))}</p>
      </div>
    </article>`
  ).join('');
  $('#founderGrid').innerHTML = FOUNDERS.map(
    (f, i) => `<article class="founder" data-reveal style="--d:${(i % 2) * 0.08}s">
      <img src="${f.img}" alt="${esc(f.name)}" width="112" height="112" loading="lazy" />
      <div>
        <h4>${esc(f.name)}</h4>
        <p class="f-role">${esc(L(f.role))}</p>
        <p class="f-bio">${esc(L(f.bio))}</p>
      </div>
    </article>`
  ).join('');
  observeReveals();
}

function renderTestimonials() {
  $('#testiGrid').innerHTML = TESTIMONIALS.map(
    (q, i) => `<figure class="testi" data-reveal style="--d:${(i % 3) * 0.08}s">
      <img src="${q.img}" alt="" width="480" height="640" loading="lazy" />
      <div>
        <blockquote>“${esc(L(q.quote))}”</blockquote>
        <figcaption>${esc(L(q.who))}</figcaption>
      </div>
    </figure>`
  ).join('');
  observeReveals();
}

// ---------- reveal on scroll ----------
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
);
function observeReveals() {
  $$('[data-reveal]:not(.in)').forEach((el) => io.observe(el));
}

// ---------- counters ----------
function runCounters() {
  $$('[data-count]').forEach((el) => {
    const to = +el.dataset.count;
    if (reduced || to < 5) return;
    const start = performance.now();
    const dur = 1400;
    const step = (now) => {
      const k = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    setTimeout(() => requestAnimationFrame(step), 500);
  });
}

// ---------- smooth scroll + header ----------
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}
function scrollToEl(sel) {
  const el = $(sel);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -70 });
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length < 2) return;
  e.preventDefault();
  closeMenu();
  scrollToEl(id);
});

const hdr = $('#hdr');
const parallaxEls = $$('[data-parallax]');
function onScroll() {
  hdr.classList.toggle('solid', window.scrollY > 40);
  if (reduced || window.innerWidth < 760) return;
  const vh = window.innerHeight;
  for (const el of parallaxEls) {
    const r = el.getBoundingClientRect();
    const c = r.top + r.height / 2 - vh / 2;
    el.style.setProperty('--py', `${(c * +el.dataset.parallax).toFixed(1)}px`);
  }
}
window.addEventListener('scroll', onScroll, { passive: true });

// ---------- mobile menu ----------
const burger = $('#burger');
function closeMenu() {
  document.body.classList.remove('menu-open');
  burger.setAttribute('aria-expanded', 'false');
}
burger.addEventListener('click', () => {
  const open = !document.body.classList.contains('menu-open');
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', String(open));
});

$$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

// ---------- 3D logo ----------
async function startLogo() {
  const canvas = $('#logo3d');
  const fail = () => document.body.classList.add('no-webgl');
  canvas.addEventListener('logo3d:fail', fail);
  try {
    const { mount } = await import('./logo3d.js');
    mount(canvas, { getSections: () => $$('[data-logo]') });
  } catch (e) {
    console.warn('3D logo unavailable', e);
    fail();
  }
}

// ---------- marquee: duplicate the strip for a seamless loop ----------
const track = $('.track');
if (track && !reduced) {
  Array.from(track.children).forEach((img) => {
    const c = img.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    track.appendChild(c);
  });
}

// ---------- boot ----------
applyLang();
observeReveals();
onScroll();
runCounters();
startLogo();
requestAnimationFrame(() => document.body.classList.add('ready'));
