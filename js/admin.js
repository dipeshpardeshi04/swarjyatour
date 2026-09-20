/* ============================================================
   Swarajya Travels — Admin Panel JS  v2.0
   Password: swarajya2025
   ============================================================ */
'use strict';

const ADMIN_PASS = 'swarajya2025';
const CARS_KEY = 'st_cars';
const PKGS_KEY = 'st_packages';
const ENQ_KEY  = 'st_enquiries';
const SETTINGS_KEY = 'st_settings';

/* ---- helpers ---- */
const getCars    = () => JSON.parse(localStorage.getItem(CARS_KEY)  || '[]');
const getPkgs    = () => JSON.parse(localStorage.getItem(PKGS_KEY)  || '[]');
const getEnqs    = () => JSON.parse(localStorage.getItem(ENQ_KEY)   || '[]');
const getSettings= () => JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
const setCars    = d => localStorage.setItem(CARS_KEY,  JSON.stringify(d));
const setPkgs    = d => localStorage.setItem(PKGS_KEY,  JSON.stringify(d));
const setEnqs    = d => localStorage.setItem(ENQ_KEY,   JSON.stringify(d));
const setSettings= d => localStorage.setItem(SETTINGS_KEY, JSON.stringify(d));

/* ---- Default seed data ---- */
const DEFAULT_CARS = [
  { id:'c1', name:'Maruti Swift Dzire', sub:'Sedan • AC • 4+1 Seater', emoji:'🚗',
    photos:[], gradient:'linear-gradient(135deg,#2c3e50,#3d5a80)',
    tags:['AC','4 Seater','Sedan','Fuel Efficient'],
    pricing:[['Local (4 hrs / 40 km)','₹700'],['Full Day (8 hrs / 80 km)','₹1,200'],['Nashik → Mumbai','₹2,800'],['Nashik → Shirdi','₹1,500'],['Per KM (extra)','₹12/km']]
  },
  { id:'c2', name:'Toyota Innova Crysta', sub:'MUV • AC • 6+1 Seater', emoji:'🚙',
    photos:[], gradient:'linear-gradient(135deg,#6d4c41,#a1887f)',
    tags:['AC','6 Seater','MUV','Premium'],
    pricing:[['Local (4 hrs / 40 km)','₹1,200'],['Full Day (8 hrs / 80 km)','₹2,000'],['Nashik → Mumbai','₹4,500'],['Nashik → Shirdi','₹2,500'],['Per KM (extra)','₹18/km']]
  }
];

const DEFAULT_PKGS = [
  { id:'p1',cat:'kumbh',name:'Kumbh Mela Pilgrim Welcome Package',emoji:'🔱',badge:'Kumbh Special',duration:'Full Day (10–12 hrs)',capacity:'Up to 6 people',price:'₹2,500',gradient:'linear-gradient(135deg,#7b2d00,#c0392b)',desc:'Airport/railway station pickup, ghat darshan (Ram Kund, Sita Gund, Tapovan), Trimbakeshwar temple, comfortable return drop.',includes:'AC car,Experienced driver,All major ghats,Trimbakeshwar',photos:[]},
  { id:'p2',cat:'kumbh',name:'Multi-Day Kumbh Mela Package',emoji:'🛕',badge:'Kumbh Special',duration:'2–3 Days',capacity:'Up to 6 people',price:'₹5,500',gradient:'linear-gradient(135deg,#922b21,#e74c3c)',desc:'2–3 day package: daily ghat visits, Trimbakeshwar puja, Nashik darshan, accommodation assistance on request.',includes:'Daily pickup/drop,All ghats,Accommodation help,Flexible timing',photos:[]},
  { id:'p3',cat:'outdoor',name:'Nashik to Shirdi One-Day Tour',emoji:'🕌',badge:'Pilgrimage',duration:'10–12 hrs',capacity:'Up to 6 people',price:'₹3,000',gradient:'linear-gradient(135deg,#1a5276,#2e86c1)',desc:'Full day Shirdi darshan — Sai Baba temple, Dwarkamai, Chavadi, Shani Shingnapur optional extension.',includes:'AC car,Driver,Return trip,Shani Shingnapur add-on',photos:[]},
  { id:'p4',cat:'outdoor',name:'Saputara Hill Station Day Trip',emoji:'⛰️',badge:'Nature',duration:'10–12 hrs',capacity:'Up to 6 people',price:'₹3,500',gradient:'linear-gradient(135deg,#1e8449,#27ae60)',desc:'Saputara lake, sunrise point, garden, tribal museum — perfect weekend getaway.',includes:'AC car,Scenic mountain route,Flexible stops,Return',photos:[]},
  { id:'p5',cat:'outdoor',name:'Nashik Wine Country Tour',emoji:'🍷',badge:'Experience',duration:'Half or Full Day',capacity:'Up to 6 people',price:'₹1,800',gradient:'linear-gradient(135deg,#6c3483,#9b59b6)',desc:"Visit Sula Vineyards, York Winery, or Fratelli Wines — India's wine capital.",includes:'AC car,Multiple winery visits,Custom timing,Perfect for groups',photos:[]},
  { id:'p6',cat:'outdoor',name:'Waterfalls & Trekking Day Trip',emoji:'💧',badge:'Trekking',duration:'8–10 hrs',capacity:'Up to 6 people',price:'₹2,200',gradient:'linear-gradient(135deg,#117a65,#1abc9c)',desc:'Dugarwadi waterfall, Anjaneri trek, Brahmagiri or Kalsubai — nature adventures.',includes:'AC car,Multiple spots,Local guide knowledge,Return',photos:[]},
  { id:'p7',cat:'indoor',name:'Nashik Heritage & Temple Tour',emoji:'🏛️',badge:'Local Tour',duration:'6–8 hrs',capacity:'Up to 6 people',price:'₹1,500',gradient:'linear-gradient(135deg,#7d6608,#d4ac0d)',desc:'Ramkund, Kalaram Temple, Coin Museum, Pandav Leni caves, Muktidham — all major Nashik spots.',includes:'AC car,All key temples,Heritage sites,Flexible itinerary',photos:[]},
  { id:'p8',cat:'indoor',name:'Trimbakeshwar Darshan from Nashik',emoji:'🛕',badge:'Pilgrimage',duration:'4–5 hrs',capacity:'Up to 6 people',price:'₹1,200',gradient:'linear-gradient(135deg,#784212,#ca6f1e)',desc:'Trimbakeshwar Jyotirlinga (one of 12), Brahmagiri hill, Godavari source.',includes:'AC car,28 km from Nashik,Return included,Early morning available',photos:[]},
  { id:'p9',cat:'oneside',name:'Nashik to Mumbai One-Way Drop',emoji:'🚌',badge:'One-Way',duration:'~3 hrs',capacity:'',price:'₹2,800',gradient:'linear-gradient(135deg,#1a1a2e,#16213e)',desc:'Comfortable AC cab from Nashik to Mumbai (170 km). Door-to-door service.',includes:'AC car,Toll included,Luggage space,Any time pickup',photos:[]},
  { id:'p10',cat:'oneside',name:'Nashik to Pune One-Way Drop',emoji:'🚗',badge:'One-Way',duration:'~3.5 hrs',capacity:'',price:'₹3,000',gradient:'linear-gradient(135deg,#154360,#1a5276)',desc:'Direct cab Nashik to Pune (210 km). Safe, timely, comfortable.',includes:'AC car,Express highway route,Luggage,Flexible pickup',photos:[]},
  { id:'p11',cat:'oneside',name:'Nashik to Shirdi One-Way Drop',emoji:'🕌',badge:'One-Way',duration:'~2 hrs',capacity:'',price:'₹1,500',gradient:'linear-gradient(135deg,#4a235a,#7d3c98)',desc:'Quick reliable cab Nashik to Shirdi (90 km).',includes:'AC car,Comfortable ride,On-time pickup,Any hour',photos:[]},
  { id:'p12',cat:'oneside',name:'Nashik to Aurangabad One-Way Drop',emoji:'🏯',badge:'One-Way',duration:'~4 hrs',capacity:'',price:'₹3,500',gradient:'linear-gradient(135deg,#0e3b29,#117a65)',desc:'Cab to Aurangabad — Ajanta/Ellora gateway. 240 km.',includes:'AC car,Toll included,Luggage space,Door-to-door',photos:[]}
];

function initStorage() {
  if (!localStorage.getItem(CARS_KEY)) setCars(DEFAULT_CARS);
  if (!localStorage.getItem(PKGS_KEY)) setPkgs(DEFAULT_PKGS);
  if (!localStorage.getItem(ENQ_KEY))  setEnqs([]);
}

/* ========== AUTH ========== */
function adminLogin() {
  const pass = document.getElementById('adminPass').value;
  if (pass === ADMIN_PASS) {
    document.getElementById('adminLogin').classList.add('hidden');
    document.getElementById('adminDashboard').classList.remove('hidden');
    initStorage();
    renderDashboard();
    renderCars();
    renderPkgs();
    renderEnquiries();
  } else {
    const err = document.getElementById('loginError');
    err.classList.remove('hidden');
    const input = document.getElementById('adminPass');
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 600);
  }
}
document.getElementById('adminPass').addEventListener('keydown', e => { if (e.key === 'Enter') adminLogin(); });

function adminLogout() {
  document.getElementById('adminDashboard').classList.add('hidden');
  document.getElementById('adminLogin').classList.remove('hidden');
  document.getElementById('adminPass').value = '';
  document.getElementById('loginError').classList.add('hidden');
}

/* ========== TAB SWITCHING ========== */
function showTab(tab, btn) {
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.add('hidden'));
  document.querySelectorAll('.admin-nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.remove('hidden');
  (btn || event.currentTarget).classList.add('active');
}

/* ========== TOAST ========== */
function showToast(msg, type='success') {
  const t = document.getElementById('adminToast');
  t.textContent = msg;
  t.className = 'admin-toast toast-' + type;
  t.classList.remove('hidden');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.add('hidden'), 3000);
}

/* ========== DASHBOARD STATS ========== */
function renderDashboard() {
  const cars = getCars(), pkgs = getPkgs(), enqs = getEnqs();
  document.getElementById('statCars').textContent  = cars.length;
  document.getElementById('statPkgs').textContent  = pkgs.length;
  document.getElementById('statEnqs').textContent  = enqs.length;
  const today = new Date().toLocaleDateString('en-IN');
  const todayEnqs = enqs.filter(e => (e.ts||'').startsWith(today.split('/').reverse().join('/')));
  document.getElementById('statToday').textContent = todayEnqs.length;
  // Recent enquiries
  const recentEl = document.getElementById('recentEnqs');
  if (recentEl) {
    const recent = enqs.slice(-3).reverse();
    recentEl.innerHTML = recent.length
      ? recent.map(e => `<div class="dash-enq-row"><span class="dash-enq-name">${e.name}</span><span class="enq-badge">${e.service}</span><span class="dash-enq-time">${e.ts||''}</span></div>`).join('')
      : '<p style="color:#999;font-size:0.88rem;">No enquiries yet.</p>';
  }
}

/* ========== IMAGE UPLOAD HELPER ========== */
// Reads File objects → base64 strings, returns Promise<string[]>
function readFilesAsBase64(files) {
  return Promise.all(Array.from(files).map(f => new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onload  = e => res(e.target.result);
    reader.onerror = rej;
    reader.readAsDataURL(f);
  })));
}

let carPhotosBuffer = [];   // holds base64 photos for current car edit
let pkgPhotosBuffer = [];   // holds base64 photos for current pkg edit

function renderPhotoPreview(photos, containerId, removeCallback) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = photos.map((src, i) => `
    <div class="photo-thumb">
      <img src="${src}" alt="photo ${i+1}" />
      <button type="button" class="photo-remove" onclick="${removeCallback}(${i})" title="Remove">✕</button>
    </div>`).join('');
}

/* ---- car photo handlers ---- */
function handleCarPhotoInput(input) {
  readFilesAsBase64(input.files).then(newPhotos => {
    carPhotosBuffer = [...carPhotosBuffer, ...newPhotos].slice(0, 6);
    renderPhotoPreview(carPhotosBuffer, 'carPhotoPreview', 'removeCarPhoto');
    input.value = '';
  });
}
function removeCarPhoto(i) {
  carPhotosBuffer.splice(i, 1);
  renderPhotoPreview(carPhotosBuffer, 'carPhotoPreview', 'removeCarPhoto');
}

/* ---- pkg photo handlers ---- */
function handlePkgPhotoInput(input) {
  readFilesAsBase64(input.files).then(newPhotos => {
    pkgPhotosBuffer = [...pkgPhotosBuffer, ...newPhotos].slice(0, 6);
    renderPhotoPreview(pkgPhotosBuffer, 'pkgPhotoPreview', 'removePkgPhoto');
    input.value = '';
  });
}
function removePkgPhoto(i) {
  pkgPhotosBuffer.splice(i, 1);
  renderPhotoPreview(pkgPhotosBuffer, 'pkgPhotoPreview', 'removePkgPhoto');
}

/* ========== CARS ========== */
let carSearch = '';
function renderCars() {
  let cars = getCars();
  if (carSearch) cars = cars.filter(c => c.name.toLowerCase().includes(carSearch));
  const el = document.getElementById('carsList');
  if (!cars.length) { el.innerHTML = '<div class="empty-state">🚗 No cars found. Click "+ Add Car" to get started.</div>'; return; }
  el.innerHTML = cars.map(c => {
    const thumb = (c.photos && c.photos[0])
      ? `<img src="${c.photos[0]}" class="admin-item-photo" alt="${c.name}" />`
      : `<div class="admin-item-preview" style="background:${c.gradient||'#2c3e50'};"><span style="font-size:2rem">${c.emoji||'🚗'}</span></div>`;
    return `
    <div class="admin-item-card" data-id="${c.id}">
      ${thumb}
      <div class="admin-item-body">
        <h4>${c.name}</h4>
        <p class="item-sub">${c.sub||''}</p>
        <div class="item-tags">${(c.tags||[]).map(t=>`<span class="car-tag">${t}</span>`).join('')}</div>
        <p class="item-price-hint">${c.pricing&&c.pricing[0] ? 'From '+c.pricing[0][1] : ''}</p>
      </div>
      <div class="admin-item-actions">
        <button class="btn btn-sm btn-outline" onclick="editCar('${c.id}')">✏️ Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deleteCar('${c.id}')">🗑 Delete</button>
        <button class="btn btn-sm btn-preview" onclick="previewCar('${c.id}')">👁 Preview</button>
      </div>
    </div>`;
  }).join('');
}

function openCarModal() {
  carPhotosBuffer = [];
  document.getElementById('carForm').reset();
  document.getElementById('carId').value = '';
  document.getElementById('carModalTitle').textContent = 'Add New Car';
  document.getElementById('carPhotoPreview').innerHTML = '';
  document.getElementById('carModal').classList.remove('hidden');
}

function editCar(id) {
  const car = getCars().find(c => c.id === id);
  if (!car) return;
  carPhotosBuffer = [...(car.photos||[])];
  document.getElementById('carId').value      = car.id;
  document.getElementById('cName').value      = car.name;
  document.getElementById('cSub').value       = car.sub||'';
  document.getElementById('cEmoji').value     = car.emoji||'🚗';
  document.getElementById('cGradient').value  = car.gradient||'';
  document.getElementById('cTags').value      = (car.tags||[]).join(', ');
  document.getElementById('cPricing').value   = (car.pricing||[]).map(r=>r.join('|')).join('\n');
  document.getElementById('cDesc').value      = car.desc||'';
  renderPhotoPreview(carPhotosBuffer, 'carPhotoPreview', 'removeCarPhoto');
  document.getElementById('carModalTitle').textContent = 'Edit Car';
  document.getElementById('carModal').classList.remove('hidden');
}

function closeCarModal() { document.getElementById('carModal').classList.add('hidden'); }

function saveCar(e) {
  e.preventDefault();
  const id = document.getElementById('carId').value || 'c'+Date.now();
  const pricingRaw = document.getElementById('cPricing').value.trim();
  const pricing = pricingRaw.split('\n').filter(Boolean).map(r=>r.split('|').map(s=>s.trim()));
  const car = {
    id,
    name:     document.getElementById('cName').value.trim(),
    sub:      document.getElementById('cSub').value.trim(),
    emoji:    document.getElementById('cEmoji').value.trim()||'🚗',
    gradient: document.getElementById('cGradient').value.trim()||'linear-gradient(135deg,#2c3e50,#3d5a80)',
    tags:     document.getElementById('cTags').value.split(',').map(s=>s.trim()).filter(Boolean),
    pricing,
    desc:     document.getElementById('cDesc').value.trim(),
    photos:   carPhotosBuffer
  };
  let cars = getCars();
  const idx = cars.findIndex(c=>c.id===id);
  if (idx>=0) cars[idx]=car; else cars.push(car);
  setCars(cars);
  closeCarModal();
  renderCars();
  renderDashboard();
  showToast('✅ Car saved!');
}

function deleteCar(id) {
  if (!confirm('Delete this car? This cannot be undone.')) return;
  setCars(getCars().filter(c=>c.id!==id));
  renderCars();
  renderDashboard();
  showToast('🗑 Car deleted.', 'warn');
}

function previewCar(id) {
  const car = getCars().find(c=>c.id===id);
  if (!car) return;
  const photos = car.photos&&car.photos.length
    ? car.photos.map((p,i)=>`<img src="${p}" style="width:100%;border-radius:8px;margin-bottom:8px;" alt="car photo ${i+1}"/>`).join('')
    : `<div style="background:${car.gradient};height:180px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:4rem;">${car.emoji}</div>`;
  const pricing = (car.pricing||[]).map(r=>`<tr><td>${r[0]}</td><td style="font-weight:700;color:#c0392b;">${r[1]}</td></tr>`).join('');
  openInfoModal(`<h3 style="margin-bottom:12px;">${car.name}</h3>
    ${photos}
    <p style="color:#666;margin:10px 0;">${car.sub||''}</p>
    <table style="width:100%;border-collapse:collapse;font-size:0.9rem;margin-top:8px;">
      <thead><tr><th style="background:#fff0ee;padding:8px;text-align:left;color:#c0392b;">Type</th><th style="background:#fff0ee;padding:8px;text-align:left;color:#c0392b;">Rate</th></tr></thead>
      <tbody>${pricing}</tbody>
    </table>`);
}

/* ========== PACKAGES ========== */
let adminPkgFilter = 'all';
let pkgSearch = '';

function filterAdminPkgs(btn, cat) {
  adminPkgFilter = cat;
  document.querySelectorAll('#tab-packages .filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderPkgs();
}

function renderPkgs() {
  let pkgs = getPkgs();
  if (adminPkgFilter !== 'all') pkgs = pkgs.filter(p=>p.cat===adminPkgFilter);
  if (pkgSearch) pkgs = pkgs.filter(p=>p.name.toLowerCase().includes(pkgSearch));
  const el = document.getElementById('pkgsList');
  if (!pkgs.length) { el.innerHTML = '<div class="empty-state">📦 No packages found.</div>'; return; }
  el.innerHTML = pkgs.map(p => {
    const thumb = (p.photos&&p.photos[0])
      ? `<img src="${p.photos[0]}" class="admin-item-photo" alt="${p.name}" />`
      : `<div class="admin-item-preview" style="background:${p.gradient||'#c0392b'};"><span style="font-size:2rem">${p.emoji||'📦'}</span></div>`;
    return `
    <div class="admin-item-card" data-id="${p.id}">
      ${thumb}
      <div class="admin-item-body">
        <h4>${p.name}</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
          <span class="enq-badge">${p.cat}</span>
          ${p.duration?`<span class="item-meta">⏱ ${p.duration}</span>`:''}
          <span style="color:#c0392b;font-weight:700;font-size:0.9rem;">Starting ${p.price}</span>
        </div>
        <p class="item-sub" style="margin-top:6px;">${(p.desc||'').substring(0,80)}…</p>
      </div>
      <div class="admin-item-actions">
        <button class="btn btn-sm btn-outline" onclick="editPkg('${p.id}')">✏️ Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deletePkg('${p.id}')">🗑 Delete</button>
        <button class="btn btn-sm btn-preview" onclick="previewPkg('${p.id}')">👁 Preview</button>
      </div>
    </div>`;
  }).join('');
}

function openPkgModal() {
  pkgPhotosBuffer = [];
  document.getElementById('pkgForm').reset();
  document.getElementById('pkgId').value = '';
  document.getElementById('pkgModalTitle').textContent = 'Add New Package';
  document.getElementById('pkgPhotoPreview').innerHTML = '';
  document.getElementById('pkgModal').classList.remove('hidden');
}

function editPkg(id) {
  const pkg = getPkgs().find(p=>p.id===id);
  if (!pkg) return;
  pkgPhotosBuffer = [...(pkg.photos||[])];
  document.getElementById('pkgId').value       = pkg.id;
  document.getElementById('pName').value       = pkg.name;
  document.getElementById('pCat').value        = pkg.cat;
  document.getElementById('pEmoji').value      = pkg.emoji;
  document.getElementById('pBadge').value      = pkg.badge||'';
  document.getElementById('pDuration').value   = pkg.duration||'';
  document.getElementById('pCapacity').value   = pkg.capacity||'';
  document.getElementById('pPrice').value      = pkg.price;
  document.getElementById('pGradient').value   = pkg.gradient||'';
  document.getElementById('pDesc').value       = pkg.desc;
  document.getElementById('pIncludes').value   = pkg.includes||'';
  renderPhotoPreview(pkgPhotosBuffer, 'pkgPhotoPreview', 'removePkgPhoto');
  document.getElementById('pkgModalTitle').textContent = 'Edit Package';
  document.getElementById('pkgModal').classList.remove('hidden');
}

function closePkgModal() { document.getElementById('pkgModal').classList.add('hidden'); }

function savePkg(e) {
  e.preventDefault();
  const id = document.getElementById('pkgId').value || 'p'+Date.now();
  const pkg = {
    id,
    cat:      document.getElementById('pCat').value,
    name:     document.getElementById('pName').value.trim(),
    emoji:    document.getElementById('pEmoji').value.trim()||'📦',
    badge:    document.getElementById('pBadge').value.trim(),
    duration: document.getElementById('pDuration').value.trim(),
    capacity: document.getElementById('pCapacity').value.trim(),
    price:    document.getElementById('pPrice').value.trim(),
    gradient: document.getElementById('pGradient').value.trim()||'linear-gradient(135deg,#c0392b,#e67e22)',
    desc:     document.getElementById('pDesc').value.trim(),
    includes: document.getElementById('pIncludes').value.trim(),
    photos:   pkgPhotosBuffer
  };
  let pkgs = getPkgs();
  const idx = pkgs.findIndex(p=>p.id===id);
  if (idx>=0) pkgs[idx]=pkg; else pkgs.push(pkg);
  setPkgs(pkgs);
  closePkgModal();
  renderPkgs();
  renderDashboard();
  showToast('✅ Package saved!');
}

function deletePkg(id) {
  if (!confirm('Delete this package?')) return;
  setPkgs(getPkgs().filter(p=>p.id!==id));
  renderPkgs();
  renderDashboard();
  showToast('🗑 Package deleted.', 'warn');
}

function previewPkg(id) {
  const p = getPkgs().find(x=>x.id===id);
  if (!p) return;
  const photos = (p.photos&&p.photos.length)
    ? p.photos.map((ph,i)=>`<img src="${ph}" style="width:100%;border-radius:8px;margin-bottom:8px;" alt="pkg photo ${i+1}"/>`).join('')
    : `<div style="background:${p.gradient};height:160px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:3.5rem;">${p.emoji}</div>`;
  const inc = (p.includes||'').split(',').filter(Boolean).map(s=>`<li>✅ ${s.trim()}</li>`).join('');
  openInfoModal(`<h3 style="margin-bottom:10px;">${p.name}</h3>
    ${photos}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
      ${p.duration?`<span style="background:#f5f5f5;padding:4px 10px;border-radius:20px;font-size:0.82rem;">⏱ ${p.duration}</span>`:''}
      ${p.capacity?`<span style="background:#f5f5f5;padding:4px 10px;border-radius:20px;font-size:0.82rem;">👥 ${p.capacity}</span>`:''}
    </div>
    <p style="color:#333;font-size:0.92rem;line-height:1.6;">${p.desc}</p>
    <p style="font-size:1.1rem;font-weight:700;color:#c0392b;margin:12px 0;">Starting ${p.price}</p>
    <ul style="list-style:none;display:flex;flex-wrap:wrap;gap:6px;">${inc}</ul>`);
}

/* ========== ENQUIRIES ========== */
let enqFilter = 'all';

function renderEnquiries() {
  let enqs = getEnqs().slice().reverse();
  if (enqFilter !== 'all') enqs = enqs.filter(e => e.service && e.service.toLowerCase().includes(enqFilter));
  const el = document.getElementById('enquiriesList');
  if (!enqs.length) { el.innerHTML = '<div class="empty-state">📩 No enquiries yet.</div>'; return; }
  el.innerHTML = enqs.map((e, i) => {
    const isDone = e.done;
    const initials = (e.name||'?').split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
    return `
    <div class="enq-card${isDone?' enq-done':''}">
      <!-- HEADER ROW -->
      <div class="enq-header">
        <div class="enq-avatar">${initials}</div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong style="font-size:.95rem;">${e.name||'Unknown'}</strong>
            <span class="enq-badge">${e.service||'General'}</span>
            ${isDone?'<span style="background:#d4edda;color:#155724;padding:2px 8px;border-radius:99px;font-size:.72rem;font-weight:700;">✅ Done</span>':''}
          </div>
          <span style="font-size:.76rem;color:#aaa;">${e.ts||''}</span>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <button class="btn btn-sm" style="background:#f0f4ff;color:#1a5276;padding:5px 10px;font-size:.75rem;" onclick="viewEnquiryDetail(${i})">👁 Details</button>
          <button class="enq-delete" onclick="deleteEnquiry(${i})" title="Delete">✕</button>
        </div>
      </div>

      <!-- FULL DETAILS GRID -->
      <div class="enq-details-grid">
        <div class="enq-detail-item">
          <span class="enq-detail-label">📞 Phone</span>
          <span class="enq-detail-value"><a href="tel:${e.phone}" style="color:#d62828;font-weight:700;">${e.phone}</a></span>
        </div>
        <div class="enq-detail-item">
          <span class="enq-detail-label">📅 Travel Date</span>
          <span class="enq-detail-value" style="font-weight:700;color:#1a5276;">${e.date||'–'}</span>
        </div>
        <div class="enq-detail-item">
          <span class="enq-detail-label">📍 Pickup / Source</span>
          <span class="enq-detail-value">${e.pickup||e.source||'–'}</span>
        </div>
        <div class="enq-detail-item">
          <span class="enq-detail-label">🏁 Destination</span>
          <span class="enq-detail-value">${e.destination||e.dest||'–'}</span>
        </div>
        ${e.people?`<div class="enq-detail-item"><span class="enq-detail-label">👥 Passengers</span><span class="enq-detail-value">${e.people}</span></div>`:''}
        ${e.message?`<div class="enq-detail-item" style="grid-column:1/-1;"><span class="enq-detail-label">💬 Message</span><span class="enq-detail-value" style="font-style:italic;">"${e.message}"</span></div>`:''}
      </div>

      <!-- ACTION BUTTONS -->
      <div class="enq-actions">
        <a href="tel:${e.phone}" class="btn btn-sm btn-call">📞 Call</a>
        <a href="https://wa.me/91${(e.phone||'').replace(/\D/g,'')}?text=Hi+${encodeURIComponent(e.name||'')}%2C+regarding+your+${encodeURIComponent(e.service||'')}+enquiry+for+${encodeURIComponent(e.date||'')}+from+${encodeURIComponent(e.pickup||'Nashik')}+to+${encodeURIComponent(e.destination||'')}" class="btn btn-sm btn-whatsapp" target="_blank">💬 WhatsApp</a>
        <button class="btn btn-sm btn-outline" onclick="markEnquiry(${i})">${isDone?'↩ Unmark':'✅ Mark Done'}</button>
        <button class="btn btn-sm" style="background:#fff0ee;color:#c0392b;" onclick="deleteEnquiry(${i})">🗑 Delete</button>
      </div>
    </div>`;
  }).join('');
}

/* Full detail modal popup */
function viewEnquiryDetail(idx) {
  const enqs = getEnqs().slice().reverse();
  const e = enqs[idx];
  if(!e) return;
  openInfoModal(`
    <div style="padding-bottom:8px;">
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;">
        <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#d62828,#f77f00);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.3rem;flex-shrink:0;">${(e.name||'?')[0].toUpperCase()}</div>
        <div>
          <h3 style="font-size:1.1rem;font-weight:800;margin-bottom:4px;">${e.name}</h3>
          <span style="background:#fff0ee;color:#d62828;padding:3px 12px;border-radius:99px;font-size:.78rem;font-weight:700;">${e.service||'General Enquiry'}</span>
        </div>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:.88rem;">
        <tr style="border-bottom:1px solid #f0f0f0;">
          <td style="padding:10px 0;color:#888;width:40%;font-weight:600;">📞 Phone</td>
          <td style="padding:10px 0;font-weight:700;"><a href="tel:${e.phone}" style="color:#d62828;">${e.phone}</a></td>
        </tr>
        <tr style="border-bottom:1px solid #f0f0f0;">
          <td style="padding:10px 0;color:#888;font-weight:600;">📅 Travel Date</td>
          <td style="padding:10px 0;font-weight:700;color:#1a5276;">${e.date||'–'}</td>
        </tr>
        <tr style="border-bottom:1px solid #f0f0f0;">
          <td style="padding:10px 0;color:#888;font-weight:600;">📍 Pickup / Source</td>
          <td style="padding:10px 0;">${e.pickup||e.source||'Not specified'}</td>
        </tr>
        <tr style="border-bottom:1px solid #f0f0f0;">
          <td style="padding:10px 0;color:#888;font-weight:600;">🏁 Destination</td>
          <td style="padding:10px 0;">${e.destination||e.dest||'Not specified'}</td>
        </tr>
        <tr style="border-bottom:1px solid #f0f0f0;">
          <td style="padding:10px 0;color:#888;font-weight:600;">👥 Passengers</td>
          <td style="padding:10px 0;">${e.people||'Not specified'}</td>
        </tr>
        <tr style="border-bottom:1px solid #f0f0f0;">
          <td style="padding:10px 0;color:#888;font-weight:600;">🕐 Received</td>
          <td style="padding:10px 0;font-size:.82rem;color:#666;">${e.ts||'–'}</td>
        </tr>
        ${e.message?`<tr><td style="padding:10px 0;color:#888;font-weight:600;vertical-align:top;">💬 Message</td><td style="padding:10px 0;font-style:italic;">"${e.message}"</td></tr>`:''}
      </table>
      <div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap;">
        <a href="tel:${e.phone}" class="btn btn-sm" style="background:linear-gradient(135deg,#f77f00,#e06000);color:#fff;">📞 Call Now</a>
        <a href="https://wa.me/91${(e.phone||'').replace(/\D/g,'')}?text=Hi+${encodeURIComponent(e.name||'')}%2C+regarding+your+${encodeURIComponent(e.service||'')}+booking+from+${encodeURIComponent(e.pickup||'Nashik')}+to+${encodeURIComponent(e.destination||'')}+on+${encodeURIComponent(e.date||'')}.+Please+confirm+your+booking!" class="btn btn-sm" style="background:linear-gradient(135deg,#25d366,#1a9e4e);color:#fff;" target="_blank">💬 WhatsApp Confirm</a>
      </div>
    </div>
  `);
}

function deleteEnquiry(idx) {
  const enqs = getEnqs().slice().reverse();
  const orig = getEnqs();
  const item = enqs[idx];
  const origIdx = orig.findIndex(e => e.ts === item.ts && e.phone === item.phone);
  if (origIdx >= 0) { orig.splice(origIdx, 1); setEnqs(orig); }
  renderEnquiries();
  renderDashboard();
  showToast('🗑 Enquiry removed.', 'warn');
}

function markEnquiry(idx) {
  const enqs = getEnqs().slice().reverse();
  const orig = getEnqs();
  const item = enqs[idx];
  const origIdx = orig.findIndex(e => e.ts === item.ts && e.phone === item.phone);
  if (origIdx >= 0) { orig[origIdx].done = true; setEnqs(orig); }
  renderEnquiries();
  showToast('✅ Marked as done!');
}

function clearEnquiries() {
  if (!confirm('Clear ALL enquiries?')) return;
  setEnqs([]);
  renderEnquiries();
  renderDashboard();
  showToast('🗑 All cleared.', 'warn');
}

function filterEnq(btn, filter) {
  enqFilter = filter;
  document.querySelectorAll('#tab-enquiries .filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderEnquiries();
}

/* ========== INFO MODAL (preview) ========== */
function openInfoModal(html) {
  const m = document.getElementById('infoModal');
  document.getElementById('infoModalBody').innerHTML = html;
  m.classList.remove('hidden');
}
function closeInfoModal() { document.getElementById('infoModal').classList.add('hidden'); }

/* ========== SETTINGS ========== */
function saveSettings(e) {
  e.preventDefault();
  const s = {
    phone:    document.getElementById('sPhone').value.trim(),
    whatsapp: document.getElementById('sWhatsapp').value.trim(),
    address:  document.getElementById('sAddress').value.trim(),
    tagline:  document.getElementById('sTagline').value.trim(),
  };
  setSettings(s);
  showToast('✅ Settings saved!');
}

function loadSettings() {
  const s = getSettings();
  if (s.phone)    document.getElementById('sPhone').value    = s.phone;
  if (s.whatsapp) document.getElementById('sWhatsapp').value = s.whatsapp;
  if (s.address)  document.getElementById('sAddress').value  = s.address;
  if (s.tagline)  document.getElementById('sTagline').value  = s.tagline;
}

/* ========== EXPORT DATA ========== */
function exportData() {
  const data = { cars: getCars(), packages: getPkgs(), enquiries: getEnqs(), exportedAt: new Date().toISOString() };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'swarajya-data-' + new Date().toISOString().slice(0,10) + '.json';
  a.click();
  showToast('📦 Data exported!');
}

function resetAllData() {
  if (!confirm('RESET ALL DATA? This will remove all cars, packages, and enquiries!')) return;
  if (!confirm('Are you absolutely sure? This cannot be undone!')) return;
  localStorage.removeItem(CARS_KEY);
  localStorage.removeItem(PKGS_KEY);
  localStorage.removeItem(ENQ_KEY);
  initStorage();
  renderDashboard();
  renderCars();
  renderPkgs();
  renderEnquiries();
  showToast('⚠️ Data reset to defaults.', 'warn');
}

/* ========== SEARCH ========== */
document.addEventListener('DOMContentLoaded', () => {
  const carSrch = document.getElementById('carSearchInput');
  if (carSrch) carSrch.addEventListener('input', e => { carSearch = e.target.value.toLowerCase(); renderCars(); });
  const pkgSrch = document.getElementById('pkgSearchInput');
  if (pkgSrch) pkgSrch.addEventListener('input', e => { pkgSearch = e.target.value.toLowerCase(); renderPkgs(); });
  loadSettings();
});

/* ================================================================
   ADMIN v3 — Bookings, Trip Status, Maintenance, Revenue Report
   ================================================================ */
const BOOKINGS_KEY='st_bookings', MAINT_KEY='st_maint';
const getBookings2=()=>JSON.parse(localStorage.getItem(BOOKINGS_KEY)||'[]');
const setBookings2=d=>localStorage.setItem(BOOKINGS_KEY,JSON.stringify(d));
const getMaint=()=>JSON.parse(localStorage.getItem(MAINT_KEY)||'[]');
const setMaint=d=>localStorage.setItem(MAINT_KEY,JSON.stringify(d));

const TRIP_STATUSES=['confirmed','assigned','onway','started','completed'];
const TRIP_LABELS={confirmed:'✅ Confirmed',assigned:'🚗 Driver Assigned',onway:'🏎️ On the Way',started:'🟢 Trip Started',completed:'🏁 Completed'};

/* Patch renderDashboard to include bookings stats */
const _origRenderDashboard=window.renderDashboard;
window.renderDashboard=function(){
  if(_origRenderDashboard) _origRenderDashboard();
  const bookings=getBookings2();
  const today=new Date().toISOString().slice(0,10);
  const todayB=bookings.filter(b=>b.date===today);
  const upcoming=bookings.filter(b=>b.date>=today&&b.status!=='completed');
  const completed=bookings.filter(b=>b.status==='completed');
  // update additional stat elements if they exist
  const el1=document.getElementById('statBookings');if(el1)el1.textContent=bookings.length;
  const el2=document.getElementById('statUpcoming');if(el2)el2.textContent=upcoming.length;
  const el3=document.getElementById('statToday');if(el3)el3.textContent=todayB.length;
  // render upcoming trips panel
  const upEl=document.getElementById('upcomingTrips');
  if(upEl){
    upEl.innerHTML=upcoming.length
      ?upcoming.slice(0,5).map(b=>`<div class="dash-enq-row">
          <span class="dash-enq-name">${b.customerName}</span>
          <span class="enq-badge" style="background:rgba(52,152,219,.1);color:#1a5276;">${b.carName}</span>
          <span style="font-size:.78rem;color:#666;">${b.date}</span>
          <span class="booking-status bs-${b.status}" style="margin-left:auto;">${TRIP_LABELS[b.status]||b.status}</span>
        </div>`).join('')
      :'<p style="color:#999;font-size:.85rem;">No upcoming trips.</p>';
  }
  // maintenance alerts
  const maintEl=document.getElementById('maintAlerts');
  if(maintEl){
    const maint=getMaint();
    const today2=new Date();
    const alerts=maint.filter(m=>{
      const nextDate=new Date(m.nextService);
      const days=(nextDate-today2)/(1000*60*60*24);
      return days<=30;
    });
    maintEl.innerHTML=alerts.length
      ?alerts.map(m=>`<div class="maint-card ${new Date(m.nextService)<=today2?'due':''}">
          <span>🔧</span>
          <div class="maint-info">
            <strong>${m.name} — Service ${new Date(m.nextService)<=today2?'OVERDUE!':'Due Soon'}</strong>
            <small>Due: ${m.nextService} · ${m.notes}</small>
          </div>
        </div>`).join('')
      :'<p style="color:#27ae60;font-size:.85rem;">✅ All vehicles serviced. No alerts.</p>';
  }
};

/* ── BOOKINGS TAB ── */
window.renderBookings=function(){
  const bookings=getBookings2().slice().reverse();
  const el=document.getElementById('bookingsList');
  if(!el) return;
  if(!bookings.length){el.innerHTML='<div class="empty-state">📅 No bookings yet.</div>';return;}
  el.innerHTML=bookings.map((b,i)=>`
    <div class="booking-card">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
        <div class="enq-avatar">${(b.customerName||'?')[0].toUpperCase()}</div>
        <div><strong style="font-size:.95rem;">${b.customerName}</strong> <span style="font-size:.78rem;color:#888;">${b.id}</span></div>
        <span class="booking-status bs-${b.status}">${TRIP_LABELS[b.status]||b.status}</span>
        <span style="margin-left:auto;font-size:.8rem;color:#999;">${b.date}</span>
      </div>
      <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:.85rem;color:#666;margin-bottom:12px;">
        <span>📞 <a href="tel:${b.phone}" style="color:#d62828;font-weight:600;">${b.phone}</a></span>
        <span>🚗 ${b.carName||'TBD'}</span>
        ${b.trip?`<span>📍 ${b.trip}</span>`:''}
        ${b.pax?`<span>👥 ${b.pax} pax</span>`:''}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <label style="font-size:.78rem;font-weight:700;color:#666;">Update Status:</label>
        <select onchange="updateTripStatus('${b.id}',this.value)" style="padding:5px 10px;border:1.5px solid #e5e7eb;border-radius:8px;font-family:inherit;font-size:.82rem;cursor:pointer;">
          ${TRIP_STATUSES.map(s=>`<option value="${s}" ${s===b.status?'selected':''}>${TRIP_LABELS[s]}</option>`).join('')}
        </select>
        <a href="tel:${b.phone}" class="btn btn-sm btn-call" style="padding:5px 14px;">📞 Call</a>
        <a href="https://wa.me/91${b.phone.replace(/\D/g,'')}?text=Hi+${encodeURIComponent(b.customerName)}+your+trip+status+is+${encodeURIComponent(TRIP_LABELS[b.status]||b.status)}" class="btn btn-sm btn-whatsapp" target="_blank" style="padding:5px 14px;">💬 Notify</a>
        ${b.status==='completed'?`<a href="https://wa.me/91${b.phone.replace(/\D/g,'')}?text=Hi+${encodeURIComponent(b.customerName)}+thank+you+for+travelling+with+Swarajya+Travels!+We+hope+you+enjoyed+the+trip.+Please+leave+us+a+Google+review+%F0%9F%8C%9F+https://g.page/r/swarajyatravels/review" class="btn btn-sm" style="background:#fff0ee;color:#d62828;padding:5px 14px;" target="_blank">⭐ Request Review</a>`:''}
      </div>
    </div>`).join('');
};

window.updateTripStatus=function(bookingId,newStatus){
  const bookings=getBookings2();
  const idx=bookings.findIndex(b=>b.id===bookingId);
  if(idx<0)return;
  bookings[idx].status=newStatus;
  if(!bookings[idx].statusHistory) bookings[idx].statusHistory=[];
  bookings[idx].statusHistory.push({status:newStatus,ts:new Date().toLocaleString('en-IN')});
  setBookings2(bookings);
  renderBookings();
  showToast('✅ Trip status updated to: '+TRIP_LABELS[newStatus]);
  // Auto review request on completion
  if(newStatus==='completed'){
    const b=bookings[idx];
    showToast('⭐ Trip completed! Use "Request Review" to ask for a Google review.',  'success');
  }
};

/* ── MONTHLY REVENUE REPORT ── */
window.renderReport=function(){
  const el=document.getElementById('reportContent');if(!el)return;
  const bookings=getBookings2();
  const enqs=getEnqs();
  const now=new Date();
  const thisMonth=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  const monthBookings=bookings.filter(b=>b.date&&b.date.startsWith(thisMonth));
  const completedThis=monthBookings.filter(b=>b.status==='completed');
  // Estimate revenue from completed trips
  let revenue=0;
  completedThis.forEach(b=>{
    const car=getCars().find(c=>c.id===b.carId);
    const price=car&&car.pricing&&car.pricing[1]?parseInt(car.pricing[1][1].replace(/[^0-9]/g,'')):1500;
    revenue+=price;
  });
  // Top packages
  const enqServices={};
  enqs.forEach(e=>{if(e.service){enqServices[e.service]=(enqServices[e.service]||0)+1;}});
  const topPkg=Object.entries(enqServices).sort((a,b)=>b[1]-a[1]).slice(0,3);

  el.innerHTML=`
    <div class="report-grid">
      <div class="report-card"><div class="report-val">${monthBookings.length}</div><div class="report-lbl">Bookings This Month</div></div>
      <div class="report-card green"><div class="report-val">${completedThis.length}</div><div class="report-lbl">Trips Completed</div></div>
      <div class="report-card blue"><div class="report-val">${enqs.length}</div><div class="report-lbl">Total Enquiries</div></div>
      <div class="report-card gold"><div class="report-val">₹${revenue.toLocaleString('en-IN')}</div><div class="report-lbl">Est. Revenue (Month)</div></div>
    </div>
    <div style="background:#fff;border-radius:14px;padding:20px;box-shadow:0 2px 12px rgba(0,0,0,.06);margin-bottom:16px;">
      <h4 style="font-size:.95rem;font-weight:700;margin-bottom:14px;">🏆 Top Requested Services</h4>
      ${topPkg.map(([s,c])=>`<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><span style="font-size:.85rem;flex:1;">${s}</span><span style="font-weight:700;color:#d62828;">${c} enquiries</span><div style="height:8px;border-radius:4px;background:#d62828;width:${Math.min(c*20,120)}px;"></div></div>`).join('')||'<p style="color:#aaa;font-size:.85rem;">No data yet.</p>'}
    </div>
    <div style="background:#fff;border-radius:14px;padding:20px;box-shadow:0 2px 12px rgba(0,0,0,.06);">
      <h4 style="font-size:.95rem;font-weight:700;margin-bottom:14px;">📅 This Month's Bookings</h4>
      ${monthBookings.length?monthBookings.map(b=>`<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #f0f0f0;flex-wrap:wrap;font-size:.84rem;"><span style="font-weight:600;">${b.customerName}</span><span style="color:#888;">${b.date}</span><span style="color:#888;">${b.carName}</span><span class="booking-status bs-${b.status}" style="margin-left:auto;">${TRIP_LABELS[b.status]||b.status}</span></div>`).join(''):'<p style="color:#aaa;font-size:.85rem;">No bookings this month.</p>'}
    </div>`;
};

/* ── MAINTENANCE TAB ── */
window.renderMaintenance=function(){
  const el=document.getElementById('maintList');if(!el)return;
  const maint=getMaint();
  const today=new Date();
  el.innerHTML=maint.map((m,i)=>{
    const nextDate=new Date(m.nextService);
    const days=Math.round((nextDate-today)/(1000*60*60*24));
    const isDue=days<=0, isSoon=days>0&&days<=30;
    return `<div class="booking-card">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
        <span style="font-size:2rem;">${m.carId==='c1'?'🚗':'🚙'}</span>
        <div><strong>${m.name}</strong></div>
        <span class="booking-status ${isDue?'bs-pending':isSoon?'bs-onway':'bs-completed'}" style="margin-left:auto;">${isDue?'⚠️ OVERDUE':isSoon?`⏳ Due in ${days} days`:`✅ OK (${days} days)`}</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:.83rem;color:#666;margin-bottom:12px;">
        <span>Last Service: <strong>${m.lastService}</strong></span>
        <span>Next Due: <strong style="color:${isDue?'#c0392b':isSoon?'#b7791f':'#1a7a32'}">${m.nextService}</strong></span>
        <span>Last KM: <strong>${m.lastKm?.toLocaleString('en-IN')}</strong></span>
        <span>Next at KM: <strong>${m.nextKm?.toLocaleString('en-IN')}</strong></span>
      </div>
      <p style="font-size:.82rem;color:#888;margin-bottom:12px;">📝 ${m.notes}</p>
      <button class="btn btn-sm btn-outline" onclick="editMaint(${i})">✏️ Update Service Record</button>
    </div>`;
  }).join('');
};

window.editMaint=function(i){
  const maint=getMaint();const m=maint[i];
  const newDate=prompt(`Update next service date for ${m.name}:`,m.nextService);
  if(!newDate)return;
  const newKm=prompt(`Update next service KM for ${m.name}:`,m.nextKm);
  maint[i].lastService=m.nextService;maint[i].nextService=newDate;
  if(newKm){maint[i].lastKm=maint[i].nextKm;maint[i].nextKm=parseInt(newKm);}
  setMaint(maint);
  renderMaintenance();renderDashboard();
  showToast('✅ Maintenance record updated!');
};

/* DOMContentLoaded hook */
document.addEventListener('DOMContentLoaded',()=>{
  // existing search listeners
  const carSrch=document.getElementById('carSearchInput');if(carSrch)carSrch.addEventListener('input',e=>{window.carSearch=e.target.value.toLowerCase();renderCars&&renderCars();});
  const pkgSrch=document.getElementById('pkgSearchInput');if(pkgSrch)pkgSrch.addEventListener('input',e=>{window.pkgSearch=e.target.value.toLowerCase();renderPkgs&&renderPkgs();});
  loadSettings&&loadSettings();
});

/* ================================================================
   PRICE MANAGER — Simple UI for non-tech client
   ================================================================ */

/* Hardcoded car data (images, specs fixed — only prices editable) */
const HARDCODED_CARS = [
  {
    id:'c1', name:'Maruti Swift Dzire', sub:'Sedan · AC · 4+1 Seater',
    img:'https://imgd.aeplcdn.com/664x374/n/cw/ec/45691/dzire-exterior-right-front-three-quarter-2.jpeg?q=80',
    emoji:'🚗', color:'#1a2a6c',
    features:['Air Conditioned','4 Passengers','GPS Enabled','Fuel Efficient','Spacious Boot'],
    routes:['Local 4hrs/40km','Full Day 8hrs/80km','Nashik → Mumbai','Nashik → Shirdi','Nashik → Pune','Nashik → Aurangabad','Nashik → Trimbakeshwar','Per KM (extra)']
  },
  {
    id:'c2', name:'Toyota Innova Crysta', sub:'MUV · AC · 6+1 Seater',
    img:'https://imgd.aeplcdn.com/664x374/n/cw/ec/115025/innova-crysta-exterior-right-front-three-quarter-4.jpeg?q=80',
    emoji:'🚙', color:'#4a1942',
    features:['Air Conditioned','6 Passengers','Extra Luggage Space','Premium Comfort','Long Journey Ready'],
    routes:['Local 4hrs/40km','Full Day 8hrs/80km','Nashik → Mumbai','Nashik → Shirdi','Nashik → Pune','Nashik → Aurangabad','Nashik → Trimbakeshwar','Per KM (extra)']
  }
];

window.renderPriceManager = function() {
  renderCarPriceManager();
  renderPkgPriceManager();
};

function renderCarPriceManager() {
  const el = document.getElementById('carPriceManager');
  if (!el) return;
  const cars = getCars();

  el.innerHTML = HARDCODED_CARS.map(hc => {
    const car = cars.find(c => c.id === hc.id) || { pricing: [] };
    const pricingRows = hc.routes.map((route, ri) => {
      const existing = car.pricing && car.pricing[ri] ? car.pricing[ri][1].replace(/[^0-9]/g,'') : '';
      return `<div class="pm-row">
        <span class="pm-route">${route}</span>
        <div class="pm-input-wrap">
          <span class="pm-rupee">₹</span>
          <input type="number" class="pm-input" id="cpr_${hc.id}_${ri}" value="${existing}" placeholder="0" min="0"/>
        </div>
      </div>`;
    }).join('');

    return `<div class="pm-car-card">
      <div class="pm-car-header" style="background:${hc.color}">
        <img src="${hc.img}" alt="${hc.name}" onerror="this.style.display='none'" style="width:100%;height:100%;object-fit:cover;opacity:.5;position:absolute;inset:0;"/>
        <div style="position:relative;z-index:1;padding:16px;">
          <div style="font-size:2rem;margin-bottom:4px;">${hc.emoji}</div>
          <strong style="color:#fff;font-size:1rem;display:block;">${hc.name}</strong>
          <small style="color:rgba(255,255,255,.7);">${hc.sub}</small>
        </div>
      </div>
      <div class="pm-prices">
        <p style="font-size:.76rem;color:#888;margin-bottom:10px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;">Enter price in ₹ (numbers only)</p>
        ${pricingRows}
        <button class="btn btn-sm" style="background:#27ae60;color:#fff;width:100%;margin-top:12px;font-size:.9rem;" onclick="saveCarPrices('${hc.id}')">✅ Save ${hc.name} Prices</button>
      </div>
    </div>`;
  }).join('');
}

window.saveCarPrices = function(carId) {
  const hc = HARDCODED_CARS.find(c => c.id === carId);
  if (!hc) return;
  const cars = getCars();
  let car = cars.find(c => c.id === carId);
  if (!car) {
    car = { id: carId, name: hc.name, sub: hc.sub, emoji: hc.emoji,
            photos: [], gradient: `linear-gradient(135deg,${hc.color},#333)`,
            tags: hc.features, pricing: [] };
    cars.push(car);
  }
  car.pricing = hc.routes.map((route, ri) => {
    const inp = document.getElementById(`cpr_${carId}_${ri}`);
    const val = inp ? inp.value.trim() : '';
    const isKm = route.toLowerCase().includes('per km');
    const formatted = val ? (isKm ? `₹${val}/km` : `₹${parseInt(val).toLocaleString('en-IN')}`) : '–';
    return [route, formatted];
  }).filter(r => r[1] !== '–');
  setCars(cars);
  showToast(`✅ ${hc.name} prices saved! Website updated instantly.`);
  renderCars();
};

function renderPkgPriceManager() {
  const el = document.getElementById('pkgPriceManager');
  if (!el) return;
  const pkgs = getPkgs();
  if (!pkgs.length) { el.innerHTML = '<p style="color:#aaa;">No packages yet.</p>'; return; }

  el.innerHTML = pkgs.map(p => `
    <div class="pm-pkg-row">
      <div style="display:flex;align-items:center;gap:10px;flex:1;">
        <span style="font-size:1.5rem;">${p.emoji||'📦'}</span>
        <div style="flex:1;min-width:0;">
          <strong style="font-size:.88rem;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.name}</strong>
          <small style="color:#888;font-size:.75rem;">${p.cat}</small>
        </div>
      </div>
      <div class="pm-input-wrap" style="width:130px;flex-shrink:0;">
        <span class="pm-rupee">₹</span>
        <input type="number" class="pm-input" id="ppr_${p.id}" value="${p.price?p.price.replace(/[^0-9]/g,''):''}" placeholder="0" min="0"/>
      </div>
      <button class="btn btn-sm" style="background:#27ae60;color:#fff;flex-shrink:0;padding:8px 14px;" onclick="savePkgPrice('${p.id}')">✅ Save</button>
    </div>`).join('');
}

window.savePkgPrice = function(pkgId) {
  const pkgs = getPkgs();
  const idx = pkgs.findIndex(p => p.id === pkgId);
  if (idx < 0) return;
  const inp = document.getElementById(`ppr_${pkgId}`);
  if (!inp || !inp.value) { showToast('❌ Please enter a price.', 'warn'); return; }
  const num = parseInt(inp.value);
  pkgs[idx].price = '₹' + num.toLocaleString('en-IN');
  setPkgs(pkgs);
  showToast(`✅ "${pkgs[idx].name}" price updated to ₹${num.toLocaleString('en-IN')}!`);
  renderPkgs();
  renderPriceManager();
};

/* Also render price manager inside cars tab */
const _origRenderCars = window.renderCars;
window.renderCarsExtended = function() {
  if (typeof renderCars === 'function') renderCars();
  renderCarPriceManagerInCarsTab();
};
function renderCarPriceManagerInCarsTab() {
  const el = document.getElementById('priceManagerGrid');
  if (!el) return;
  el.innerHTML = HARDCODED_CARS.map(hc => {
    const cars = getCars();
    const car = cars.find(c => c.id === hc.id) || { pricing: [] };
    const rows = hc.routes.slice(0,5).map((route,ri) => {
      const val = car.pricing&&car.pricing[ri] ? car.pricing[ri][1].replace(/[^0-9]/g,'') : '';
      return `<div class="pm-row"><span class="pm-route" style="font-size:.76rem;">${route}</span><div class="pm-input-wrap"><span class="pm-rupee">₹</span><input type="number" class="pm-input" id="ctpr_${hc.id}_${ri}" value="${val}" placeholder="0"/></div></div>`;
    }).join('');
    return `<div style="background:#fff;border-radius:12px;padding:16px;border:1px solid #e5e7eb;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
        <span style="font-size:1.8rem;">${hc.emoji}</span>
        <div><strong style="font-size:.92rem;">${hc.name}</strong><br><small style="color:#888;font-size:.75rem;">${hc.sub}</small></div>
      </div>
      ${rows}
      <button class="btn btn-sm" style="background:#27ae60;color:#fff;width:100%;margin-top:10px;" onclick="saveCarPrices('${hc.id}')">✅ Save</button>
    </div>`;
  }).join('');
}
/* ==================================
   REVIEWS MANAGEMENT
=================================== */
let allReviews = [];

async function renderReviews() {
  const tbody = document.getElementById('reviewsTbody');
  if(!tbody) return;
  tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">Loading reviews...</td></tr>';
  
  try {
    const res = await fetch('https://swarjyatour.vercel.app/api/reviews');
    allReviews = await res.json();
    
    if(allReviews.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#666;">No reviews found.</td></tr>';
      return;
    }
    
    tbody.innerHTML = allReviews.map(r => `
      <tr>
        <td>${new Date(r.created_at).toLocaleDateString()}</td>
        <td><strong>${r.author}</strong></td>
        <td>${r.tour}</td>
        <td>${'⭐'.repeat(r.rating)}</td>
        <td style="max-width:250px;white-space:normal;font-size:0.85rem;">"${r.text}"</td>
        <td>
          <span class="status-badge" style="background:${r.approved ? '#d4edda' : '#f8d7da'}; color:${r.approved ? '#155724' : '#721c24'}; padding:4px 8px; border-radius:12px; font-size:0.75rem;">
            ${r.approved ? 'Approved' : 'Hidden'}
          </span>
        </td>
        <td>
          <button class="btn btn-sm" style="background:${r.approved ? '#f39c12' : '#27ae60'};color:#fff;" onclick="toggleReview('${r._id}', ${r.approved})">
            ${r.approved ? 'Hide' : 'Approve'}
          </button>
          <button class="btn btn-sm btn-red" onclick="deleteReview('${r._id}')">🗑️</button>
        </td>
      </tr>
    `).join('');
  } catch(err) {
    console.error(err);
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:red;">Error loading reviews.</td></tr>';
  }
}

async function toggleReview(id, currentStatus) {
  if(!confirm(`Are you sure you want to ${currentStatus ? 'hide' : 'approve'} this review?`)) return;
  try {
    const res = await fetch(`https://swarjyatour.vercel.app/api/reviews/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ approved: !currentStatus })
    });
    if(res.ok) {
      renderReviews();
    } else {
      alert('Error updating review status.');
    }
  } catch(err) {
    alert('Failed to connect to server.');
  }
}

async function deleteReview(id) {
  if(!confirm('Are you sure you want to delete this review permanently?')) return;
  try {
    const res = await fetch(`https://swarjyatour.vercel.app/api/reviews/${id}`, {
      method: 'DELETE'
    });
    if(res.ok) {
      renderReviews();
    } else {
      alert('Error deleting review.');
    }
  } catch(err) {
    alert('Failed to connect to server.');
  }
}

