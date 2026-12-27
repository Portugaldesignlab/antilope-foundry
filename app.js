const HERO_SLIDES = [
  {
    img: 'images/hero-brand-1.jpg',
    pill: 'CASE 01 // ANTILOPE STUDIO BRAND IDENTITY',
    title: 'PRECISION TYPE IN THE REAL WORLD',
    sub: '60 original typeface families applied across luxury packaging, architectural stationery, and anodized hardware. Mac OTF + PC TTF + Web WOFF2.'
  },
  {
    img: 'images/hero-brand-2.jpg',
    pill: 'CASE 02 // SOLARIS SERIF & KRONA OCTA',
    title: 'EDITORIAL BOOKS & ARCHITECTURAL SIGNAGE',
    sub: 'Debossed high-contrast serif book covers paired with 45-degree chamfered wayfinding plaques.'
  },
  {
    img: 'images/hero-brand-3.jpg',
    pill: 'CASE 03 // SIETCH, ORUUN & NEBULA',
    title: 'SCI-FI HARDWARE & ALIEN WORLD-BUILDING',
    sub: 'Titanium flight cases, monolith plaques, and woven mission patches using our original Dune-inspired & oblique typefaces.'
  },
  {
    img: 'images/hero-1.png',
    pill: 'SPECIMEN 04 // 1000 UPM TYPE SYSTEM',
    title: 'ENGINEERED FOR TYPOGRAPHERS',
    sub: 'Every family calibrated with +8 optical overshoots, Pan-European Latin-1 accents, and Typography Insight benchmark kerning.'
  }
];

const TIERS = [
  { id: 'desktop', label: 'Desktop (Mac & PC)', mult: 1 },
  { id: 'web', label: 'Webfont (WOFF2)', mult: 1.2 },
  { id: 'studio', label: 'Studio Unlimited', mult: 2.5 }
];

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,:;!?-_/\()[]+=&#@*';

let FONTS = [];
let cart = [];
let activeCategory = 'all';
let activeLicense = 'all';
let searchQuery = '';
let currentSlide = 0;

// Hero Carousel
function setHeroSlide(idx) {
  currentSlide = idx;
  const s = HERO_SLIDES[idx];
  document.getElementById('heroSlideImg').src = s.img;
  document.getElementById('heroEyebrow').textContent = s.pill;
  document.getElementById('heroHeadline').textContent = s.title;
  document.getElementById('heroSub').textContent = s.sub;
  document.querySelectorAll('.hero-tab').forEach((b, i) => b.classList.toggle('active', i === idx));
}

document.getElementById('heroTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.hero-tab');
  if (btn) setHeroSlide(Number(btn.dataset.slide));
});

setInterval(() => setHeroSlide((currentSlide + 1) % HERO_SLIDES.length), 6500);

document.getElementById('heroFreeBtn').addEventListener('click', () => {
  activeLicense = 'free';
  document.querySelectorAll('#licenseToggle .lic-btn').forEach(b => b.classList.toggle('active', b.dataset.lic === 'free'));
  renderCatalog();
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
});

// Inject @font-face rules dynamically for all 50 families
function injectFontFaces(fonts) {
  const style = document.createElement('style');
  const rules = [];
  fonts.forEach(f => {
    f.weights.forEach(w => {
      rules.push(`@font-face { font-family: '${f.name}'; src: url('${w.woff2}') format('woff2'); font-weight: ${w.w}; font-display: swap; }`);
    });
  });
  style.textContent = rules.join('\n');
  document.head.appendChild(style);
}

// Type Lab
const pgFont = document.getElementById('pgFont');
const pgWeight = document.getElementById('pgWeight');
const pgSize = document.getElementById('pgSize');
const pgTrack = document.getElementById('pgTrack');
const pgSizeVal = document.getElementById('pgSizeVal');
const pgTrackVal = document.getElementById('pgTrackVal');
const pgInput = document.getElementById('pgInput');
const pgStage = document.getElementById('pgStage');

function initPlayground() {
  pgFont.innerHTML = '';
  FONTS.forEach(f => {
    const opt = document.createElement('option');
    opt.value = f.id;
    opt.textContent = `${f.name} (${f.price === 0 ? 'Free' : '€' + f.price})`;
    pgFont.appendChild(opt);
  });
  updatePgWeights();
  applyPgStyles();

  pgFont.addEventListener('change', () => { updatePgWeights(); applyPgStyles(); });
  pgWeight.addEventListener('change', applyPgStyles);
  pgSize.addEventListener('input', applyPgStyles);
  pgTrack.addEventListener('input', applyPgStyles);

  document.getElementById('surfacePills').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    document.querySelectorAll('#surfacePills button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    pgStage.className = `playground-stage surface-${btn.dataset.surface}`;
  });
}

function updatePgWeights() {
  const font = FONTS.find(f => f.id === pgFont.value) || FONTS[0];
  pgWeight.innerHTML = '';
  font.weights.forEach(w => {
    const opt = document.createElement('option');
    opt.value = w.w;
    opt.textContent = `${w.label} (${w.w})`;
    if (w.w === font.defaultWeight) opt.selected = true;
    pgWeight.appendChild(opt);
  });
}

function applyPgStyles() {
  const font = FONTS.find(f => f.id === pgFont.value) || FONTS[0];
  const size = pgSize.value;
  const track = (Number(pgTrack.value) / 100).toFixed(2);
  pgSizeVal.textContent = `${size}px`;
  pgTrackVal.textContent = `${track}em`;
  pgInput.style.fontFamily = `'${font.name}', sans-serif`;
  pgInput.style.fontWeight = pgWeight.value;
  pgInput.style.fontSize = `${size}px`;
  pgInput.style.letterSpacing = `${track}em`;
}

// Catalog Rendering
function renderCatalog() {
  const grid = document.getElementById('fontGrid');
  grid.innerHTML = '';

  const filtered = FONTS.filter(f => {
    const matchCat = activeCategory === 'all' || f.category === activeCategory;
    const isFree = f.price === 0 && Boolean(f.downloadZip);
    const matchLic = activeLicense === 'all' || (activeLicense === 'free' ? isFree : !isFree);
    const q = searchQuery.trim().toLowerCase();
    const matchQ = !q || f.name.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q) || f.category.includes(q);
    return matchCat && matchLic && matchQ;
  });

  document.getElementById('resultCount').textContent = `Showing ${filtered.length} of ${FONTS.length} families`;

  filtered.forEach(font => {
    const card = document.createElement('article');
    card.className = 'font-card';
    card.dataset.cat = font.category;

    const isFree = font.price === 0 && Boolean(font.downloadZip);
    const badgeClass = isFree ? 'badge-free' : 'badge-paid';
    const badgeText = isFree ? `${font.license} (FREE)` : `FROM €${font.price}`;

    card.innerHTML = `
      <div class="card-cover">
        <img src="${font.cover}" alt="${font.name} specimen" loading="lazy" />
        <span class="badge ${badgeClass}">${badgeText}</span>
      </div>
      <div class="card-body">
        <div class="card-top">
          <h3>${font.name}</h3>
          <span class="card-meta">${font.weights.length} Weights &bull; Mac &amp; PC</span>
        </div>
        <p class="card-desc">${font.desc}</p>
        <div class="card-tester">
          <div class="card-live-input" contenteditable="true" spellcheck="false" style="font-family:'${font.name}'; font-weight:${font.defaultWeight};">${font.sample}</div>
          <div class="weight-pills">
            ${font.weights.map(w => `<button type="button" class="w-pill ${w.w === font.defaultWeight ? 'active' : ''}" data-w="${w.w}">${w.label}</button>`).join('')}
          </div>
        </div>
        <div class="card-actions">
          <button type="button" class="btn-ghost inspect-btn">Inspect Glyphs</button>
          ${
            isFree
              ? `<a class="btn-free" href="${font.downloadZip}" download>Download Free Pack (.ZIP)</a>`
              : `<select class="tier-select">
                   ${TIERS.map(t => `<option value="${t.id}">${t.label} — €${Math.round(font.price * t.mult)}</option>`).join('')}
                 </select>
                 <button type="button" class="btn-primary add-cart-btn">Add to Cart</button>`
          }
        </div>
      </div>
    `;

    const liveInput = card.querySelector('.card-live-input');
    card.querySelectorAll('.w-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        card.querySelectorAll('.w-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        liveInput.style.fontWeight = pill.dataset.w;
      });
    });

    card.querySelector('.inspect-btn').addEventListener('click', () => openGlyphModal(font));

    const addBtn = card.querySelector('.add-cart-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const tierId = card.querySelector('.tier-select').value;
        const tier = TIERS.find(t => t.id === tierId);
        const unitPrice = Math.round(font.price * tier.mult);
        cart.push({ uid: Date.now() + Math.random(), fontName: font.name, tierLabel: tier.label, price: unitPrice });
        renderCart();
        openCart();
      });
    }

    grid.appendChild(card);
  });
}

// Filters & Search
document.getElementById('disciplineBar').addEventListener('click', (e) => {
  const btn = e.target.closest('.disc-btn');
  if (!btn) return;
  document.querySelectorAll('.disc-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeCategory = btn.dataset.cat;
  renderCatalog();
});

document.getElementById('licenseToggle').addEventListener('click', (e) => {
  const btn = e.target.closest('.lic-btn');
  if (!btn) return;
  document.querySelectorAll('.lic-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeLicense = btn.dataset.lic;
  renderCatalog();
});

document.getElementById('searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

// Glyph Inspector Modal
const glyphModal = document.getElementById('glyphModal');
const glyphZoom = document.getElementById('glyphZoom');
const glyphCells = document.getElementById('glyphCells');

function openGlyphModal(font) {
  document.getElementById('modalTitle').textContent = `${font.name} — Glyph Map`;
  document.getElementById('modalSub').textContent = `${font.license} • Mac (OTF) & Windows PC (TTF)`;
  glyphZoom.style.fontFamily = `'${font.name}'`;
  glyphZoom.style.fontWeight = font.defaultWeight;
  glyphZoom.textContent = 'A';
  glyphCells.innerHTML = '';
  for (const ch of GLYPHS) {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'glyph-cell';
    cell.style.fontFamily = `'${font.name}'`;
    cell.style.fontWeight = font.defaultWeight;
    cell.textContent = ch;
    cell.addEventListener('click', () => { glyphZoom.textContent = ch; });
    glyphCells.appendChild(cell);
  }
  glyphModal.classList.remove('hidden');
}

document.getElementById('closeGlyphModal').addEventListener('click', () => glyphModal.classList.add('hidden'));
document.getElementById('glyphBackdrop').addEventListener('click', () => glyphModal.classList.add('hidden'));

// Cart Drawer
const cartDrawer = document.getElementById('cartDrawer');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutMsg = document.getElementById('checkoutMsg');

function openCart() { cartDrawer.classList.remove('hidden'); }
function closeCart() { cartDrawer.classList.add('hidden'); }

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
document.getElementById('cartBackdrop').addEventListener('click', closeCart);

function renderCart() {
  cartCountEl.textContent = cart.length;
  cartItemsEl.innerHTML = '';
  let total = 0;
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p style="color:#9898a6;font-size:13px;">Your commercial license cart is empty.</p>';
  } else {
    cart.forEach(item => {
      total += item.price;
      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `
        <div>
          <strong>${item.fontName}</strong>
          <small>${item.tierLabel}</small>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <strong>€${item.price}</strong>
          <button type="button" class="icon-btn" style="width:26px;height:26px;font-size:15px;">&times;</button>
        </div>
      `;
      row.querySelector('button').addEventListener('click', () => {
        cart = cart.filter(c => c.uid !== item.uid);
        renderCart();
      });
      cartItemsEl.appendChild(row);
    });
  }
  cartTotalEl.textContent = `€${total}`;
}

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return;
  const total = cart.reduce((s, i) => s + i.price, 0);
  checkoutMsg.textContent = `Order confirmed (€${total}). Commercial OTF + TTF license keys and download links are issued upon payment confirmation.`;
  checkoutMsg.classList.remove('hidden');
  cart = [];
  renderCart();
});

// Knowledge & Anatomy Lab interactions
const ANAT_INFO = {
  cap: '<strong>Cap Height (700 UPM):</strong> Top boundary of flat uppercase letters (H, E, T). Round letters like O and C overshoot by +8 units so they look optically level.',
  xh: '<strong>x-Height (500 UPM):</strong> Height of lowercase bodies (~71% of Cap Height). A tall x-height dramatically improves screen legibility at small sizes.',
  base: '<strong>Baseline (0 UPM):</strong> The primary horizontal anchor where all characters rest. Descenders (g, j, p, q, y) extend down to -200 UPM.',
  over: '<strong>Optical Overshoot (+8 UPM):</strong> Curved bowls (O, S, C) and pointed apexes extend slightly past Cap Height & Baseline so they do not appear smaller than flat stems.'
};

document.getElementById('anatomyPills').addEventListener('click', (e) => {
  const btn = e.target.closest('.anat-btn');
  if (!btn) return;
  document.querySelectorAll('.anat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const m = btn.dataset.metric;
  document.getElementById('anatomyStage').dataset.active = m;
  document.getElementById('anatomyExplain').innerHTML = ANAT_INFO[m];
});

let kernOn = true;
document.getElementById('kernToggleBtn').addEventListener('click', (e) => {
  kernOn = !kernOn;
  e.target.textContent = `Toggle: Optical Kerning ${kernOn ? 'ON' : 'OFF'}`;
  const demo = document.getElementById('kernDemo');
  demo.className = `kern-demo ${kernOn ? 'kern-on' : 'kern-off'}`;
});

document.querySelectorAll('.pair-btn, .case-try-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const fid = btn.dataset.font;
    if (FONTS.some(f => f.id === fid)) {
      pgFont.value = fid;
      updatePgWeights();
      pgInput.textContent = btn.dataset.text;
      applyPgStyles();
      document.getElementById('playground').scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// 30 Brand Identity Hero Lookbook
let IDENTITIES = [];
let activeSector = 'all';

function renderIdentities() {
  const grid = document.getElementById('identityGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const items = IDENTITIES.filter(i => activeSector === 'all' || i.sector === activeSector);
  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'id-card';
    card.style.setProperty('--id-acc', item.accent);
    card.innerHTML = `
      <img src="${item.img}" alt="${item.brand} — ${item.medium}" loading="lazy" />
      <div class="id-meta">
        <span class="id-sector">${item.sectorLabel} &bull; ${item.fontName}</span>
        <strong>${item.brand}</strong>
        <small>${item.medium}</small>
      </div>
    `;
    card.addEventListener('click', () => {
      document.getElementById('heroSlideImg').src = item.img;
      document.getElementById('heroEyebrow').textContent = `${item.sectorLabel.toUpperCase()} // ${item.fontName.toUpperCase()}`;
      document.getElementById('heroHeadline').textContent = item.brand.toUpperCase();
      document.getElementById('heroSub').textContent = `Applied on ${item.medium} using ${item.fontName} (Mac OTF + Windows PC TTF + Web WOFF2).`;
      if (FONTS.some(f => f.id === item.fontId)) {
        pgFont.value = item.fontId;
        updatePgWeights();
        pgInput.textContent = item.brand.toUpperCase();
        applyPgStyles();
      }
      document.getElementById('hero-ads').scrollIntoView({ behavior: 'smooth' });
    });
    grid.appendChild(card);
  });
}

document.getElementById('sectorBar').addEventListener('click', (e) => {
  const btn = e.target.closest('.sec-btn');
  if (!btn) return;
  document.querySelectorAll('.sec-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeSector = btn.dataset.sec;
  renderIdentities();
});

// Signs, Warnings & Pictograms Section
let SIGNS = [];
let activeSignCat = 'all';

function renderSigns() {
  const grid = document.getElementById('signsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const items = SIGNS.filter(s => activeSignCat === 'all' || s.cat === activeSignCat);
  items.forEach(s => {
    const card = document.createElement('div');
    card.className = 'sign-card';
    card.innerHTML = `
      <div class="sign-preview">
        <img src="${s.svg}" alt="${s.title}" loading="lazy" />
      </div>
      <div class="sign-body">
        <span class="sign-code">${s.code} &bull; KEY "${s.key}"</span>
        <strong>${s.title}</strong>
        <div class="sign-dls">
          <a class="sign-dl" href="${s.svg}" download="${s.id}.svg">SVG</a>
          <a class="sign-dl" href="${s.png}" download="${s.id}.png">PNG</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

document.getElementById('signFilterBar').addEventListener('click', (e) => {
  const btn = e.target.closest('.sign-btn');
  if (!btn) return;
  document.querySelectorAll('.sign-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeSignCat = btn.dataset.scat;
  renderSigns();
});

// Boot
Promise.all([
  fetch('catalog.json').then(r => r.json()),
  fetch('identities.json').then(r => r.json()),
  fetch('signs.json').then(r => r.json())
]).then(([fontsData, idData, signsData]) => {
  FONTS = fontsData;
  IDENTITIES = idData;
  SIGNS = signsData;
  injectFontFaces(FONTS);
  initPlayground();
  renderIdentities();
  renderCatalog();
  renderSigns();
  renderCart();
});
