const HERO_SLIDES = [
  {
    img: 'images/hero-brand-1.jpg',
    label: '01. Antilope Packaging',
    pill: 'CASE 01 // ANTILOPE STUDIO BRAND IDENTITY',
    title: 'PRECISION TYPE IN THE REAL WORLD',
    sub: '60 original typeface families applied across luxury packaging, architectural stationery, and anodized hardware.'
  },
  {
    img: 'images/hero-brand-2.jpg',
    label: '02. Solaris & Krona',
    pill: 'CASE 02 // SOLARIS SERIF & KRONA OCTA',
    title: 'EDITORIAL BOOKS & ARCHITECTURAL SIGNAGE',
    sub: 'Debossed high-contrast serif book covers paired with 45-degree chamfered wayfinding plaques.'
  },
  {
    img: 'images/hero-brand-3.jpg',
    label: '03. Sietch & Nebula',
    pill: 'CASE 03 // SIETCH, ORUUN & NEBULA',
    title: 'SCI-FI HARDWARE & ALIEN WORLD-BUILDING',
    sub: 'Titanium flight cases, monolith plaques, and woven mission patches using our original Dune-inspired & oblique typefaces.'
  },
  {
    img: 'images/hero-1.png',
    label: '04. UPM Specimen',
    pill: 'SPECIMEN 04 // 1000 UPM TYPE SYSTEM',
    title: 'ENGINEERED FOR TYPOGRAPHERS',
    sub: 'Every family calibrated with +8 optical overshoots, Pan-European Latin-1 accents, and benchmark kerning.'
  },
  {
    img: 'images/cases/case-1.jpg',
    label: '05. Antilope Cover',
    pill: 'CASE 05 // ARCHITECTURAL MAGAZINE',
    title: 'ANTILOPE ISSUE 09 MONOGRAPH',
    sub: 'Brutalist concrete photography framed by wide geometric sans-serif mastheads and volt-lime spine.'
  },
  {
    img: 'images/cases/case-2.jpg',
    label: '06. Solaris Spread',
    pill: 'CASE 06 // CULTURAL EDITORIAL',
    title: 'SOLARIS 3-COLUMN EXHIBITION SPREAD',
    sub: 'High-contrast architectural serif headlines paired with travertine photography and gold folio numbering.'
  },
  {
    img: 'images/cases/case-3.jpg',
    label: '07. Krona CAD',
    pill: 'CASE 07 // HARDWARE CATALOGUE',
    title: 'KRONA 1467 EXPLODED CAD SYSTEM',
    sub: '45-degree chamfered display titles paired with vermilion callout frames and cyan monospaced spec tables.'
  },
  {
    img: 'images/identities/id-04.jpg',
    label: '08. Kunsthalle',
    pill: 'CASE 08 // ARCHITECTURE FACADE',
    title: 'KUNSTHALLE ZURICH PAVILION',
    sub: 'Sharp 90-degree Pillar Grotesk signage designed for raw concrete museum exteriors.'
  },
  {
    img: 'images/identities/id-05.jpg',
    label: '09. Atelier Nord',
    pill: 'CASE 09 // ARCHITECTURAL BLUEPRINT',
    title: 'ATELIER NORD ELEVATION BLOCK',
    sub: 'Wide technical Draftsman Mono engineered for architectural CAD drawings and section plates.'
  },
  {
    img: 'images/identities/id-08.jpg',
    label: '10. DXF Plotter',
    pill: 'CASE 10 // CNC ENGINEERING',
    title: 'DXF-PLOTTER 09 SPEC PLATE',
    sub: 'Hairline monospaced precision lettering calibrated for laser-etched machinery and CNC plates.'
  },
  {
    img: 'images/identities/id-09.jpg',
    label: '11. Turbine MK-IV',
    pill: 'CASE 11 // INDUSTRIAL SAFETY',
    title: 'TURBINE MK-IV WARNING SYSTEM',
    sub: 'Heavy Bunker Stencil built for high-visibility pressure valves, turbines, and hazard plates.'
  },
  {
    img: 'images/identities/id-10.jpg',
    label: '12. PCB Rev 4.2',
    pill: 'CASE 12 // HARDWARE SILKSCREEN',
    title: 'CIRCUIT MONO PCB SILKSCREEN',
    sub: 'Bold rounded-capsule monospace optimized for crisp solder-mask printing on circuit boards.'
  },
  {
    img: 'images/identities/id-12.jpg',
    label: '13. Bauhaus Archiv',
    pill: 'CASE 13 // SCREENPRINT POSTER',
    title: 'BAUHAUS ARCHIV 2-COLOR PRINT',
    sub: 'Pure geometric proportions set in Bauhaus Grid for limited-edition screenprint posters.'
  },
  {
    img: 'images/identities/id-13.jpg',
    label: '14. Vogue Atelier',
    pill: 'CASE 14 // LUXURY DUSTJACKET',
    title: 'DIDOT RAZOR FOIL MONOGRAPH',
    sub: 'Extreme vertical editorial contrast designed for gold-foil hardcover fashion books.'
  },
  {
    img: 'images/identities/id-14.jpg',
    label: '15. Modura Vinyl',
    pill: 'CASE 15 // 12-INCH VINYL LP',
    title: 'MODURA RECORDS PRESSING',
    sub: 'Heavy industrial Modura Grotesk paired with acid-lime record sleeve geometry.'
  },
  {
    img: 'images/identities/id-17.jpg',
    label: '16. Kinetix 60FPS',
    pill: 'CASE 16 // MOTION GRAPHICS',
    title: 'KINETIX BROADCAST TITLE CARD',
    sub: 'Forward-leaning oblique sans engineered for 4K cinema sequences and kinetic UI.'
  },
  {
    img: 'images/identities/id-18.jpg',
    label: '17. Telemetry HUD',
    pill: 'CASE 17 // AEROSPACE BROADCAST',
    title: 'TELEMETRY LIVE ORBITAL FEED',
    sub: 'Slanted aerospace monospace built for mission control lower-thirds and live data HUDs.'
  },
  {
    img: 'images/identities/id-21.jpg',
    label: '18. Forma Chair',
    pill: 'CASE 18 // FURNITURE DESIGN',
    title: 'FORMA CHAIR 01 SPEC TAG',
    sub: 'Softened Swiss neo-grotesque crafted for bent-steel furniture hang tags and showrooms.'
  },
  {
    img: 'images/identities/id-29.jpg',
    label: '19. Synth Panel',
    pill: 'CASE 19 // HARDWARE SYNTHESIZER',
    title: 'MICROGRAMMA 52 CHASSIS',
    sub: 'Ultra-wide 1952 squircle display for brushed aluminum audio hardware and studio gear.'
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

// Hero Carousel (19 Running Showcases)
function initHeroTabs() {
  const container = document.getElementById('heroTabs');
  container.innerHTML = HERO_SLIDES.map((s, i) => `
    <button type="button" class="hero-tab ${i === 0 ? 'active' : ''}" data-slide="${i}">
      <img src="${s.img}" alt="" loading="lazy" />
      <span>${s.label}</span>
    </button>
  `).join('');
}

function setHeroSlide(idx) {
  currentSlide = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
  const s = HERO_SLIDES[currentSlide];
  document.getElementById('heroSlideImg').src = s.img;
  document.getElementById('heroEyebrow').textContent = s.pill;
  document.getElementById('heroHeadline').textContent = s.title;
  document.getElementById('heroSub').textContent = s.sub;
  document.getElementById('heroCounter').textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${HERO_SLIDES.length}`;
  const tabs = document.querySelectorAll('.hero-tab');
  tabs.forEach((b, i) => {
    const active = i === currentSlide;
    b.classList.toggle('active', active);
    if (active) b.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });
}

initHeroTabs();
document.getElementById('heroTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.hero-tab');
  if (btn) setHeroSlide(Number(btn.dataset.slide));
});
document.getElementById('heroPrev').addEventListener('click', () => setHeroSlide(currentSlide - 1));
document.getElementById('heroNext').addEventListener('click', () => setHeroSlide(currentSlide + 1));

setInterval(() => setHeroSlide(currentSlide + 1), 5000);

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
        <span class="hover-affordance">&#x2922; Inspect Specimen</span>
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
    card.querySelector('.card-cover').addEventListener('click', () => openFullImageViewer({
      img: font.cover,
      meta: `${font.category.toUpperCase()} // ${font.license}`,
      title: `${font.name} — Specimen Poster`,
      desc: font.desc,
      specs: [
        { k: 'WEIGHTS', v: font.weights.map(w => w.label).join(', ') },
        { k: 'FORMATS', v: 'Mac OTF + Windows PC TTF + Web WOFF2' },
        { k: 'AVAILABILITY', v: font.price === 0 ? 'Free Download (.ZIP)' : `Commercial License — From €${font.price}` }
      ],
      fontId: font.id,
      sample: font.sample
    }));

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
      <span class="hover-affordance">&#x2922; Open Booklet</span>
      <div class="id-meta">
        <span class="id-sector">${item.sectorLabel} &bull; ${item.fontName}</span>
        <strong>${item.brand}</strong>
        <small>${item.medium}</small>
      </div>
    `;
    card.addEventListener('click', () => openBookletModal(item));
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

// Full Brand Identity Booklet Modal (Bleu / Pepsi / Mastercard Style)
const bookletModal = document.getElementById('bookletModal');
let currentBookletItem = null;

function openBookletModal(item) {
  currentBookletItem = item;
  const fontObj = FONTS.find(f => f.id === item.fontId) || FONTS[0];
  document.getElementById('bkSector').textContent = `${item.sectorLabel.toUpperCase()} // COMPLETE BRAND IDENTITY SYSTEM`;
  document.getElementById('bkTitle').textContent = `${item.brand} — Identity Booklet`;
  const acc = item.accent || '#D8FF4B';

  document.getElementById('bookletBody').innerHTML = `
    <div class="bk-grid-2">
      <div class="bk-panel" style="display:flex;flex-direction:column;justify-content:space-between;">
        <h4>01 // Primary Wordmark &amp; Brandmark</h4>
        <div class="bk-hero-word" style="font-family:'${fontObj.name}'; color:${acc};">${item.brand.toUpperCase()}</div>
        <div style="font-family:'Tektonik Mono',monospace;font-size:12px;color:#9898a6;">
          MEDIUM: ${item.medium.toUpperCase()} &bull; FONT: ${fontObj.name.toUpperCase()}
        </div>
      </div>
      <div class="bk-panel" style="padding:0;overflow:hidden;">
        <img src="${item.img}" alt="${item.brand}" style="width:100%;height:100%;object-fit:cover;display:block;" />
      </div>
    </div>

    <div class="bk-grid-2">
      <div class="bk-panel">
        <h4>02 // Color System &amp; Tonal Palette</h4>
        <div class="bk-swatches">
          <div class="bk-swatch"><div class="bk-swatch-top" style="background:${acc};"></div><div class="bk-swatch-bot">Primary<br>${acc}</div></div>
          <div class="bk-swatch"><div class="bk-swatch-top" style="background:#0B0C10;"></div><div class="bk-swatch-bot">Obsidian<br>#0B0C10</div></div>
          <div class="bk-swatch"><div class="bk-swatch-top" style="background:#F2EDE2;"></div><div class="bk-swatch-bot">Warm Cream<br>#F2EDE2</div></div>
          <div class="bk-swatch"><div class="bk-swatch-top" style="background:#262830;"></div><div class="bk-swatch-bot">Slate Grid<br>#262830</div></div>
        </div>
      </div>
      <div class="bk-panel">
        <h4>03 // Typography System (${fontObj.name})</h4>
        <div style="display:flex;align-items:baseline;gap:16px;margin-bottom:10px;">
          <span style="font-family:'${fontObj.name}';font-size:52px;line-height:1;">Aa</span>
          <span style="font-size:12px;color:#9898a6;">Weights: ${fontObj.weights.map(w => w.label).join(', ')}</span>
        </div>
        <div class="bk-glyph-strip" style="font-family:'${fontObj.name}';">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789</div>
      </div>
    </div>

    <div class="bk-panel">
      <h4>04 // Brand Applications &amp; Mockups</h4>
      <div class="bk-grid-3">
        <div class="bk-app-box" style="background:#111216;color:#f4f5f7;">
          <span class="bk-app-tag">BUSINESS CARD</span>
          <div style="font-family:'${fontObj.name}';font-size:22px;color:${acc};">${item.brand.toUpperCase()}</div>
          <span class="bk-app-tag">${item.sectorLabel.toUpperCase()} // STUDIO</span>
        </div>
        <div class="bk-app-box" style="background:#F2EDE2;color:#18130E;">
          <span class="bk-app-tag">PACKAGING &amp; PRINT</span>
          <div style="font-family:'${fontObj.name}';font-size:24px;">${item.brand.toUpperCase()}</div>
          <span class="bk-app-tag">EDITION 2026</span>
        </div>
        <div class="bk-app-box" style="background:linear-gradient(135deg,#0B0C10,#1A1C26);color:#fff;border-color:${acc};">
          <span class="bk-app-tag" style="color:${acc};">OOH BILLBOARD / MOTION</span>
          <div style="font-family:'${fontObj.name}';font-size:22px;">${item.brand.toUpperCase()}</div>
          <span class="bk-app-tag">MAC OTF + PC TTF</span>
        </div>
      </div>
    </div>

    <div class="bk-panel">
      <h4>05 // Iconography &amp; Grid System (Antilope Signs)</h4>
      <div style="font-family:'Antilope Signs';font-size:32px;letter-spacing:16px;color:${acc};">ABCDEFGH</div>
    </div>
  `;
  bookletModal.classList.remove('hidden');
}

document.getElementById('closeBookletModal').addEventListener('click', () => bookletModal.classList.add('hidden'));
document.getElementById('bookletBackdrop').addEventListener('click', () => bookletModal.classList.add('hidden'));
document.getElementById('bkLoadLabBtn').addEventListener('click', () => {
  if (!currentBookletItem) return;
  if (FONTS.some(f => f.id === currentBookletItem.fontId)) {
    pgFont.value = currentBookletItem.fontId;
    updatePgWeights();
    pgInput.textContent = currentBookletItem.brand.toUpperCase();
    applyPgStyles();
  }
  bookletModal.classList.add('hidden');
  document.getElementById('playground').scrollIntoView({ behavior: 'smooth' });
});

// Interactive Blank Slate Engine
const bsTemplate = document.getElementById('bsTemplate');
const bsFont = document.getElementById('bsFont');
const bsTitleInput = document.getElementById('bsTitleInput');
const bsSubInput = document.getElementById('bsSubInput');
const bsFinish = document.getElementById('bsFinish');
const bsSize = document.getElementById('bsSize');
const bsSizeVal = document.getElementById('bsSizeVal');
const bsCanvasPreview = document.getElementById('bsCanvasPreview');
const bsLiveTitle = document.getElementById('bsLiveTitle');
const bsLiveSub = document.getElementById('bsLiveSub');

function initBlankSlate() {
  bsFont.innerHTML = '';
  FONTS.forEach(f => {
    const opt = document.createElement('option');
    opt.value = f.id;
    opt.textContent = f.name;
    bsFont.appendChild(opt);
  });
  updateBlankSlate();
  [bsTemplate, bsFont, bsFinish].forEach(el => el.addEventListener('change', updateBlankSlate));
  [bsTitleInput, bsSubInput, bsSize].forEach(el => el.addEventListener('input', updateBlankSlate));
}

function updateBlankSlate() {
  const f = FONTS.find(x => x.id === bsFont.value) || FONTS[0];
  bsCanvasPreview.className = `bs-stage bs-tpl-${bsTemplate.value} bs-fin-${bsFinish.value}`;
  bsLiveTitle.style.fontFamily = `'${f.name}', sans-serif`;
  bsLiveTitle.style.fontWeight = f.defaultWeight;
  bsLiveTitle.style.fontSize = `${bsSize.value}px`;
  bsSizeVal.textContent = `${bsSize.value}px`;
  bsLiveTitle.textContent = bsTitleInput.value || 'ANTILOPE';
  bsLiveSub.textContent = bsSubInput.value || '';
}

document.getElementById('bsExportBtn').addEventListener('click', () => {
  const c = document.createElement('canvas');
  c.width = 1600;
  c.height = 1000;
  const ctx = c.getContext('2d');
  const finColors = {
    obsidian: ['#121318', '#F4F5F7'],
    cream: ['#EFE9DC', '#1A1510'],
    volt: ['#0E0F13', '#D8FF4B'],
    gold: ['#1A120B', '#E8C574'],
    blueprint: ['#091B2E', '#00E5FF']
  };
  const [bg, fg] = finColors[bsFinish.value] || finColors.obsidian;
  ctx.fillStyle = '#0B0C10';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = bg;
  ctx.fillRect(280, 140, 1040, 720);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 3;
  ctx.strokeRect(280, 140, 1040, 720);
  const f = FONTS.find(x => x.id === bsFont.value) || FONTS[0];
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.font = `${f.defaultWeight} ${Number(bsSize.value) * 2}px '${f.name}', sans-serif`;
  ctx.fillText(bsLiveTitle.textContent, 800, 500);
  ctx.font = `400 28px 'Tektonik Mono', monospace`;
  ctx.fillText(bsLiveSub.textContent, 800, 590);
  const link = document.createElement('a');
  link.download = `blank-slate-${bsTemplate.value}-${f.id}.png`;
  link.href = c.toDataURL('image/png');
  link.click();
});

// Luxury Brands & Furniture Bento Mosaic
let LUXURY = [];

function renderLuxury() {
  const grid = document.getElementById('luxuryGrid');
  if (!grid) return;
  grid.innerHTML = '';
  LUXURY.forEach(item => {
    const tile = document.createElement('div');
    tile.className = `lux-tile ${item.tall ? 'tall' : ''}`;
    tile.style.setProperty('--lux-acc', item.accent);
    tile.innerHTML = `
      <img src="${item.img}" alt="${item.brand} — ${item.sub}" loading="lazy" />
      <span class="lux-badge">${item.fontName}</span>
      <span class="hover-affordance">&#x2922; Open Booklet</span>
    `;
    tile.addEventListener('click', () => openBookletModal({
      brand: item.brand,
      sectorLabel: 'Luxury Furniture & Interiors',
      medium: item.sub,
      fontId: item.fontId,
      fontName: item.fontName,
      img: item.img,
      accent: item.accent
    }));
    grid.appendChild(tile);
  });
}

// Full-Page Magazine & Specimen Lightbox Reader
const CASE_STUDIES = [
  {
    img: 'images/cases/case-1.jpg',
    meta: 'ISSUE 09 // ARCHITECTURAL MONOGRAPH',
    title: 'Antilope Brutalist Cover',
    desc: 'Wide geometric sans-serif masthead with crossbar-less A paired with Swiss 700 UPM registration callouts and a volt-lime spine.',
    specs: [
      { k: 'PRIMARY TYPEFACE', v: 'Antilope Studio (Medium / Bold)' },
      { k: 'GRID & SYSTEM', v: '700 UPM Swiss Registration Grid' },
      { k: 'COLOR ACCENT', v: 'Electric Volt (#D8FF4B) on Basalt' }
    ],
    fontId: 'antilope-studio',
    sample: 'ANTILOPE ISSUE 09'
  },
  {
    img: 'images/cases/case-2.jpg',
    meta: 'FOLIO 42 // CULTURAL EDITORIAL',
    title: 'Solaris Exhibition Spread',
    desc: 'High-contrast architectural serif headline across a 3-column Swiss grid with framed pull-quote callouts on warm travertine.',
    specs: [
      { k: 'PRIMARY TYPEFACE', v: 'Solaris Serif (Free SIL OFL 1.1)' },
      { k: 'LAYOUT', v: '3-Column Editorial + Pull-Quote Box' },
      { k: 'COLOR ACCENT', v: 'Warm Gold (#E8C574) on Linen' }
    ],
    fontId: 'solaris-serif',
    sample: 'SOLARIS EXHIBITION'
  },
  {
    img: 'images/cases/case-3.jpg',
    meta: 'SEC 04 // HARDWARE SYSTEMS',
    title: 'Krona 1467 CAD Catalogue',
    desc: '45-degree chamfered display headings paired with vermilion callout frames, exploded mechanical CAD drawings, and cyan spec tables.',
    specs: [
      { k: 'HEADLINE TYPEFACE', v: 'Krona Octa (Bold)' },
      { k: 'SPEC TABLES', v: 'Tektonik Mono (SIL OFL 1.1)' },
      { k: 'COLOR ACCENT', v: 'Signal Vermilion (#FF4D2E) + Cyan' }
    ],
    fontId: 'krona-octa',
    sample: 'KRONA 1467 // REV 04'
  },
  {
    img: 'images/cases/case-4.jpg',
    meta: 'FOLIO 84–85 // SCI-FI WORLD-BUILDING',
    title: 'Arrakis & Orbital Monograph',
    desc: 'Dune-inspired desert-monolith calligraphy and orbital ring ciphers framed with Nebula Oblique title blocks.',
    specs: [
      { k: 'ALIEN SCRIPTS', v: 'Sietch Script + Guild Cipher' },
      { k: 'DISPLAY TITLES', v: 'Nebula Oblique (11.5° Shear)' },
      { k: 'COLOR ACCENT', v: 'Spice Gold + Luminous Violet (#C084FC)' }
    ],
    fontId: 'sietch-script',
    sample: 'SIETCH ARRAKIS'
  }
];

const caseReaderModal = document.getElementById('caseReaderModal');
const crStage = document.getElementById('crStage');
let currentCaseIdx = 0;
let currentReaderTarget = null;

function openFullImageViewer(data) {
  currentReaderTarget = data;
  document.getElementById('crMeta').textContent = data.meta;
  document.getElementById('crTitle').textContent = data.title;
  document.getElementById('crImg').src = data.img;
  document.getElementById('crDesc').textContent = data.desc;
  document.getElementById('crSpecs').innerHTML = (data.specs || []).map(s => `
    <div class="spec-row"><small>${s.k}</small><strong>${s.v}</strong></div>
  `).join('');
  crStage.classList.remove('zoomed');
  document.getElementById('crZoomBtn').innerHTML = 'Zoom 1.5&times;';
  caseReaderModal.classList.remove('hidden');
}

function openCaseByIndex(idx) {
  currentCaseIdx = (idx + CASE_STUDIES.length) % CASE_STUDIES.length;
  openFullImageViewer(CASE_STUDIES[currentCaseIdx]);
}

document.querySelectorAll('.case-frame, .case-open-btn').forEach(el => {
  el.addEventListener('click', () => {
    const card = el.closest('.case-card');
    openCaseByIndex(Number(card ? card.dataset.case : el.dataset.case));
  });
});

document.getElementById('crPrev').addEventListener('click', () => openCaseByIndex(currentCaseIdx - 1));
document.getElementById('crNext').addEventListener('click', () => openCaseByIndex(currentCaseIdx + 1));
document.getElementById('crZoomBtn').addEventListener('click', (e) => {
  const z = crStage.classList.toggle('zoomed');
  e.target.innerHTML = z ? 'Reset Zoom 1&times;' : 'Zoom 1.5&times;';
});
document.getElementById('closeCaseReader').addEventListener('click', () => caseReaderModal.classList.add('hidden'));
document.getElementById('caseReaderBackdrop').addEventListener('click', () => caseReaderModal.classList.add('hidden'));
document.getElementById('crTryBtn').addEventListener('click', () => {
  if (currentReaderTarget && FONTS.some(f => f.id === currentReaderTarget.fontId)) {
    pgFont.value = currentReaderTarget.fontId;
    updatePgWeights();
    pgInput.textContent = currentReaderTarget.sample || currentReaderTarget.title.toUpperCase();
    applyPgStyles();
  }
  caseReaderModal.classList.add('hidden');
  document.getElementById('playground').scrollIntoView({ behavior: 'smooth' });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    [caseReaderModal, bookletModal, glyphModal, cartDrawer].forEach(el => el.classList.add('hidden'));
  } else if (!caseReaderModal.classList.contains('hidden')) {
    if (e.key === 'ArrowRight') openCaseByIndex(currentCaseIdx + 1);
    if (e.key === 'ArrowLeft') openCaseByIndex(currentCaseIdx - 1);
  }
});

// Boot
Promise.all([
  fetch('catalog.json').then(r => r.json()),
  fetch('identities.json').then(r => r.json()),
  fetch('signs.json').then(r => r.json()),
  fetch('luxury.json').then(r => r.json())
]).then(([fontsData, idData, signsData, luxData]) => {
  FONTS = fontsData;
  IDENTITIES = idData;
  SIGNS = signsData;
  LUXURY = luxData;
  injectFontFaces(FONTS);
  initPlayground();
  initBlankSlate();
  renderIdentities();
  renderLuxury();
  renderCatalog();
  renderSigns();
  renderCart();
});
