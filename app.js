const FONTS = [
  {
    id: 'antilope-studio',
    name: 'Antilope Studio',
    category: 'commercial',
    tags: ['commercial'],
    license: 'Commercial Studio',
    price: 49,
    cover: 'images/antilope-studio.png',
    sample: 'ANTILOPE STUDIO',
    desc: 'Extended architectural geometric sans with crossbar-less A and 9 weights (ExtraThin to Black). Mac & PC.',
    weights: [
      { label: 'ExtraThin', w: 100 }, { label: 'Thin', w: 200 }, { label: 'Light', w: 300 },
      { label: 'Regular', w: 400 }, { label: 'Medium', w: 500 }, { label: 'SemiBold', w: 600 },
      { label: 'Bold', w: 700 }, { label: 'ExtraBold', w: 800 }, { label: 'Black', w: 900 }
    ],
    defaultWeight: 500,
    downloadZip: null
  },
  {
    id: 'tektonik-mono',
    name: 'Tektonik Mono',
    category: 'free',
    tags: ['free'],
    license: 'SIL OFL 1.1 (Free)',
    price: 0,
    cover: 'images/tektonik-mono.png',
    sample: 'ARCHITEKT / 2026',
    desc: 'Open-source monospaced technical sans with rounded capsule terminals. Free for personal & commercial use.',
    weights: [
      { label: 'Light', w: 300 }, { label: 'Regular', w: 400 }, { label: 'Bold', w: 700 }
    ],
    defaultWeight: 400,
    downloadZip: 'downloads/Tektonik-Mono-Free-OFL.zip'
  },
  {
    id: 'krona-octa',
    name: 'Krona Octa',
    category: 'commercial',
    tags: ['commercial'],
    license: 'Commercial Display',
    price: 39,
    cover: 'images/krona-octa.png',
    sample: 'BELLA SKY 1467',
    desc: '45-degree chamfered octagonal display typeface built for wayfinding, architectural signage, and HUDs.',
    weights: [
      { label: 'Light', w: 300 }, { label: 'Regular', w: 400 }, { label: 'Bold', w: 700 }
    ],
    defaultWeight: 400,
    downloadZip: null
  },
  {
    id: 'aether-stencil',
    name: 'Aether Stencil',
    category: 'free',
    tags: ['free', 'alien'],
    license: 'CC BY 4.0 (Free)',
    price: 0,
    cover: 'images/aether-stencil.png',
    sample: 'MARS PLANET RED',
    desc: 'Futuristic space-age stencil display with floating geometric bars. Free under Creative Commons Attribution 4.0.',
    weights: [
      { label: 'Thin', w: 200 }, { label: 'Regular', w: 400 }, { label: 'Bold', w: 700 }
    ],
    defaultWeight: 700,
    downloadZip: 'downloads/Aether-Stencil-Free-CC-BY.zip'
  },
  {
    id: 'modura-grotesk',
    name: 'Modura Grotesk',
    category: 'commercial',
    tags: ['commercial'],
    license: 'Commercial Utility',
    price: 59,
    cover: 'images/modura-grotesk.png',
    sample: 'MODURA UTILITY',
    desc: 'Heavy industrial utility grotesk engineered for high-impact posters, packaging, and brutalist grids.',
    weights: [
      { label: 'Regular', w: 400 }, { label: 'Bold', w: 700 }, { label: 'Black', w: 900 }
    ],
    defaultWeight: 900,
    downloadZip: null
  },
  {
    id: 'sietch-script',
    name: 'Sietch Script',
    category: 'free',
    tags: ['free', 'alien'],
    license: 'CC BY 4.0 (Free)',
    price: 0,
    cover: 'images/dune-alien.png',
    sample: 'ARRAKIS SIETCH',
    desc: 'Original Dune-inspired alien desert-monolith calligraphy with sweeping baselines & diamond diacritics.',
    weights: [
      { label: 'Regular', w: 400 }, { label: 'Bold', w: 700 }
    ],
    defaultWeight: 700,
    downloadZip: 'downloads/Sietch-Script-Free-CC-BY.zip'
  },
  {
    id: 'guild-cipher',
    name: 'Guild Cipher',
    category: 'commercial',
    tags: ['commercial', 'alien'],
    license: 'Commercial Sci-Fi',
    price: 45,
    cover: 'images/dune-alien.png',
    sample: 'SPACING GUILD',
    desc: 'Original Dune-inspired orbital alien cipher featuring interlocking rings, meridians, and satellite nodes.',
    weights: [
      { label: 'Regular', w: 400 }, { label: 'Bold', w: 700 }
    ],
    defaultWeight: 400,
    downloadZip: null
  },
  {
    id: 'nebula-oblique',
    name: 'Nebula Oblique',
    category: 'commercial',
    tags: ['commercial', 'alien'],
    license: 'Commercial Sci-Fi',
    price: 42,
    cover: 'images/nebula-oblique.png',
    sample: 'NEBULA OBLIQUE',
    desc: 'Forward-sheared 11.5° extended sci-fi display typeface built for aerospace branding, title cards, and HUDs.',
    weights: [
      { label: 'Light', w: 300 }, { label: 'Regular', w: 400 }, { label: 'Bold', w: 700 }
    ],
    defaultWeight: 700,
    downloadZip: null
  },
  {
    id: 'solaris-serif',
    name: 'Solaris Serif',
    category: 'free',
    tags: ['free'],
    license: 'SIL OFL 1.1 (Free)',
    price: 0,
    cover: 'images/solaris-serif.png',
    sample: 'SOLARIS SERIF',
    desc: 'High-contrast architectural slab/razor serif for editorial headlines. Free under SIL Open Font License 1.1.',
    weights: [
      { label: 'Regular', w: 400 }, { label: 'Bold', w: 700 }
    ],
    defaultWeight: 700,
    downloadZip: 'downloads/Solaris-Serif-Free-OFL.zip'
  }
];

const TIERS = [
  { id: 'desktop', label: 'Desktop (Mac & PC)', mult: 1 },
  { id: 'web', label: 'Webfont (WOFF2)', mult: 1.2 },
  { id: 'studio', label: 'Studio Unlimited', mult: 2.5 }
];

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,:;!?-_/\()[]+=&#@*';

let cart = [];
let activeFilter = 'all';

// Playground setup
const pgFont = document.getElementById('pgFont');
const pgWeight = document.getElementById('pgWeight');
const pgSize = document.getElementById('pgSize');
const pgTrack = document.getElementById('pgTrack');
const pgSizeVal = document.getElementById('pgSizeVal');
const pgTrackVal = document.getElementById('pgTrackVal');
const pgInput = document.getElementById('pgInput');
const pgStage = document.getElementById('pgStage');

function initPlayground() {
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

// Render Catalog
function renderCatalog() {
  const grid = document.getElementById('fontGrid');
  grid.innerHTML = '';
  const items = FONTS.filter(f => activeFilter === 'all' || f.tags.includes(activeFilter));
  document.querySelector('[data-filter="all"]').textContent = `All (${FONTS.length})`;

  items.forEach(font => {
    const card = document.createElement('article');
    card.className = 'font-card';

    const isFree = font.price === 0 && font.downloadZip;
    const badgeClass = isFree ? 'badge-free' : 'badge-paid';
    const badgeText = isFree ? font.license : `FROM €${font.price}`;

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

    // Weight pills inside card tester
    const liveInput = card.querySelector('.card-live-input');
    card.querySelectorAll('.w-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        card.querySelectorAll('.w-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        liveInput.style.fontWeight = pill.dataset.w;
      });
    });

    // Glyph Inspector
    card.querySelector('.inspect-btn').addEventListener('click', () => openGlyphModal(font));

    // Add to Cart (commercial only)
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

// Filters
document.getElementById('filterBar').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = btn.dataset.filter;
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

initPlayground();
renderCatalog();
renderCart();
