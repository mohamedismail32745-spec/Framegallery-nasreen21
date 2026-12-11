// ================= EDIT YOUR DETAILS HERE =================
const CONFIG = {
  brand: 'Frames Gallery21',
  whatsapp: '917200580429',          // country code 91 + number, digits only
  whatsappDisplay: '7200580429',
  instagram: 'https://www.instagram.com/frames_gallery21', // put your real Instagram link
};
// Starting price (INR) of the Classic design. Floral and Royal add the "extra" below.
const designs = [{ n: 'Classic', extra: 0 }, { n: 'Floral', extra: 150 }, { n: 'Royal', extra: 300 }];
const categories = [ // [name, emoji, price]
  ['Customized Photo Frames', '🖼️', 499], ['Wedding Photo Frames', '💍', 899], ['Nikkah Frames', '🌙', 999],
  ['Islamic Frames', '✨', 599], ['Resin Art Frames', '💧', 1499], ['3D Shadow Box Frames', '📦', 1299],
  ['Couple Frames', '👫', 699], ['Birthday Frames', '🎂', 549], ['Anniversary Frames', '💕', 699],
  ['Baby Shower Frames', '👶', 649], ['Graduation Frames', '🎓', 599], ['Wall Decor Frames', '🏛️', 799],
  ['Personalized Name Frames', '🔤', 449], ['Digital Photo Designs', '📷', 199], ['Invitation Designs', '💌', 299],
  ['Wedding Invitations', '📜', 499], ['Gift Hampers', '🎁', 999], ['Chocolate Bouquets', '🍫', 749],
  ['Flower Bouquets', '💐', 649], ['Money Bouquets', '💵', 599], ['Nikkah Gift Hampers', '🎀', 1999],
  ['Customized Gift Boxes', '🛍️', 799], ['Seer Plate Decorations', '🍽️', 1299], ['Resin Clocks', '🕰️', 1199],
  ['Custom Artwork', '🎨', 999],
];
// Real photos: put files in the images folder and list them here, e.g.
// 'Nikkah Frames': ['images/nikkah-1.jpg', 'images/nikkah-2.jpg', 'images/nikkah-3.jpg']
const photos = {};
const wallFrames = ['Wedding Photo Frames', 'Nikkah Frames', 'Resin Art Frames', '3D Shadow Box Frames', 'Couple Frames'];
const sizes = ['6x8 in', '8x10 in', '10x12 in', '12x16 in', '16x20 in', 'Custom size'];
const colors = ['Blush Pink', 'Ivory White', 'Champagne Gold', 'Rose Gold', 'Soft Beige', 'Emerald', 'Royal Blue'];
// ==========================================================

const palettes = [['#F6D9D6', '#E8C3B9'], ['#F3E7D3', '#E2CFA8'], ['#F9E3E1', '#D9A5A0'], ['#EFE3D0', '#D8BC94'], ['#F7DDD9', '#CFA0A6'], ['#F5ECDD', '#E6CF9F']];
const $ = (id) => document.getElementById(id);
const inr = (n) => '₹' + n.toLocaleString('en-IN');
const opts = (arr) => arr.map((x) => `<option>${x}</option>`).join('');

function art(ci, seed, j = 0) {
  const [name, emoji] = categories[ci], src = photos[name] && photos[name][j] || (j === 0 && photos[name] && photos[name][0]);
  if (src) return `<div class="art"><img src="${src}" alt="${name}" loading="lazy"></div>`;
  const [a, b] = palettes[seed % palettes.length];
  return `<div class="art" style="background:linear-gradient(135deg,${a},${b})" role="img" aria-label="${name}"><div class="art-mat">${emoji}</div><span class="shine"></span></div>`;
}

function sendWA(title, rows, noteEl) {
  const text = title + '\n\n' + rows.map(([k, v]) => `${k}: ${v || '-'}`).join('\n');
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener');
  noteEl.hidden = false;
  noteEl.innerHTML = `WhatsApp should now be open with your message. Review it and press send. Attach your photo in the chat if you have one. <a href="${url}" target="_blank" rel="noopener">WhatsApp did not open? Tap here.</a>`;
}

/* ---------- contact links ---------- */
$('waShow').textContent = CONFIG.whatsappDisplay;
$('waLink').href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hello ' + CONFIG.brand + ', I would like to know more about your gifts.')}`;
$('igLink').href = CONFIG.instagram;
$('telLink').href = 'tel:+' + CONFIG.whatsapp;

/* ---------- nav + intro ---------- */
$('menuBtn').onclick = () => { const o = $('menu').classList.toggle('open'); $('menuBtn').setAttribute('aria-expanded', o); };
$('menu').onclick = (e) => { if (e.target.tagName === 'A') $('menu').classList.remove('open'); };
$('skip').onclick = () => $('intro').classList.add('skipped');

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -60px 0px' });
const observe = () => document.querySelectorAll('.reveal:not(.in),.hang:not(.in)').forEach((el) => io.observe(el));

/* ---------- collections ---------- */
let active = null;
function renderChips() {
  $('chips').innerHTML = categories.map((c, i) => `<button class="chip${i === active ? ' on' : ''}" data-i="${i}">${c[0]}</button>`).join('');
}
function renderDesigns() {
  const p = $('designs');
  if (active === null) { p.classList.remove('open'); return; }
  const c = categories[active];
  p.innerHTML = `<h3>${c[0]}</h3><div class="grid three">` + designs.map((d, j) => `
    <div class="card">${art(active, active + j, j)}<div class="card-body"><b>${d.n} design</b><span>${inr(c[2] + d.extra)}</span>
    <button class="btn small gold" data-order="${active}" data-d="${j}">🛍️ Order this</button></div></div>`).join('') + '</div>';
  p.classList.add('open');
}
$('cats').innerHTML = categories.map((c, i) => `<div class="reveal" style="transition-delay:${(i % 4) * 0.05}s"><button class="card cat" data-i="${i}">${art(i, i)}<div class="card-body"><b>${c[0]}</b><span>from ${inr(c[2])}</span></div></button></div>`).join('');
function pickCategory(i) { active = active === i ? null : i; renderChips(); renderDesigns(); }
$('chips').onclick = (e) => { const b = e.target.closest('.chip'); if (b) pickCategory(+b.dataset.i); };
$('cats').onclick = (e) => { const b = e.target.closest('.card'); if (b) { active = +b.dataset.i; renderChips(); renderDesigns(); $('collections').scrollIntoView({ behavior: 'smooth' }); } };
$('designs').onclick = (e) => { const b = e.target.closest('[data-order]'); if (b) prefillOrder(+b.dataset.order, +b.dataset.d); };
function prefillOrder(ci, di) {
  $('oCat').value = categories[ci][0]; $('oDesign').value = designs[di].n;
  $('order').scrollIntoView({ behavior: 'smooth' });
}
renderChips();

/* ---------- gallery wall + zoom (FLIP animation) ---------- */
const wallIdx = wallFrames.map((n) => categories.findIndex((c) => c[0] === n)).filter((i) => i >= 0);
$('hangers').innerHTML = wallIdx.map((ci, k) => `<button class="hang" style="--d:${k * 0.14}s" data-k="${k}" aria-label="View ${categories[ci][0]}"><span class="string"></span><div class="wslot"><div class="wframe">${art(ci, ci)}</div></div><small>${categories[ci][0]}</small></button>`).join('');
let cur = null, dsel = 0, srcFrame = null, bigFrame = null;
const zoom = $('zoom'), big = $('big');
const delta = (from, to) => `translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width},${from.height / to.height})`;
function zInfo() {
  const c = categories[wallIdx[cur]];
  $('zName').textContent = c[0];
  $('zChips').innerHTML = designs.map((d, j) => `<button class="chip${j === dsel ? ' on' : ''}" data-j="${j}">${d.n}</button>`).join('');
  $('zPrice').textContent = inr(c[2] + designs[dsel].extra);
}
function openZoom(k) {
  cur = k; dsel = 0; srcFrame = document.querySelector(`.hang[data-k="${k}"] .wframe`);
  big.innerHTML = `<div class="wframe">${srcFrame.innerHTML}</div>`; bigFrame = big.firstChild; zInfo();
  const from = srcFrame.getBoundingClientRect();
  zoom.classList.add('show'); zoom.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  const to = bigFrame.getBoundingClientRect();
  bigFrame.style.transition = 'none'; bigFrame.style.transform = delta(from, to); srcFrame.style.visibility = 'hidden';
  bigFrame.getBoundingClientRect();
  bigFrame.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)'; bigFrame.style.transform = 'none';
  $('zClose').focus();
}
function closeZoom() {
  if (cur === null) return;
  const from = srcFrame.getBoundingClientRect(), to = bigFrame.getBoundingClientRect(), f = srcFrame;
  bigFrame.style.transform = delta(from, to); zoom.classList.remove('show'); zoom.setAttribute('aria-hidden', 'true'); cur = null;
  setTimeout(() => { f.style.visibility = ''; document.body.style.overflow = ''; }, 600);
}
$('hangers').onclick = (e) => { const b = e.target.closest('.hang'); if (b) openZoom(+b.dataset.k); };
$('zChips').onclick = (e) => { const b = e.target.closest('.chip'); if (b) { dsel = +b.dataset.j; zInfo(); } };
$('zClose').onclick = closeZoom;
zoom.onclick = (e) => { if (e.target === zoom || e.target.classList.contains('zoom-in')) closeZoom(); };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeZoom(); });
$('zOrder').onclick = () => { const ci = wallIdx[cur], d = dsel; closeZoom(); setTimeout(() => prefillOrder(ci, d), 650); };

/* ---------- forms ---------- */
const names = categories.map((c) => c[0]);
['cCat', 'oCat'].forEach((id) => ($(id).innerHTML = opts(names)));
['cSize', 'oSize'].forEach((id) => ($(id).innerHTML = opts(sizes)));
$('cColor').innerHTML = opts(colors);
$('oDesign').innerHTML = opts([...designs.map((d) => d.n), 'Custom design']);
$('oSize').value = sizes[1]; $('cSize').value = sizes[1];
$('cFile').onchange = (e) => ($('cFileName').textContent = e.target.files[0] ? e.target.files[0].name : 'Choose a photo');
$('oFile').onchange = (e) => ($('oFileName').textContent = e.target.files[0] ? e.target.files[0].name : 'Choose a photo');
const fileNote = (id) => { const f = $(id).files[0]; return f ? `${f.name} (I will attach it in this chat)` : ''; };

$('orderForm').onsubmit = (e) => {
  e.preventDefault();
  if (!/^[+\d\s-]{10,15}$/.test($('oPhone').value.trim())) { $('oNote').hidden = false; $('oNote').textContent = 'Please enter a valid WhatsApp number (10 digits or more).'; return; }
  const b = $('oBudget').value;
  sendWA('NEW ORDER - FRAMES GALLERY21', [
    ['Customer Name', $('oName').value], ['Phone Number', $('oPhone').value], ['Product', $('oCat').value], ['Design', $('oDesign').value],
    ['Size', $('oSize').value], ['Quantity', $('oQty').value], ['Budget', b ? '₹' + b : ''], ['Delivery Location', $('oLoc').value],
    ['Photo', fileNote('oFile')], ['Special Instructions', $('oNotes').value],
  ], $('oNote'));
};
$('customForm').onsubmit = (e) => {
  e.preventDefault();
  sendWA('NEW CUSTOM DESIGN REQUEST - FRAMES GALLERY21', [
    ['Category', $('cCat').value], ['Custom Name', $('cName').value], ['Size', $('cSize').value], ['Preferred Color', $('cColor').value],
    ['Photo', fileNote('cFile') || 'Will send in chat'], ['Special Instructions', $('cNotes').value],
  ], $('cNote'));
};

/* ---------- golden particles ---------- */
(function () {
  const c = $('particles'), ctx = c.getContext('2d');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let w, h; const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
  size(); addEventListener('resize', size);
  const ps = Array.from({ length: w < 600 ? 40 : 80 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + 0.6, s: Math.random() * 0.4 + 0.15, t: Math.random() * 6 }));
  (function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of ps) {
      p.y -= p.s; p.t += 0.02; p.x += Math.sin(p.t) * 0.3;
      if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5), o = 0.5 + Math.sin(p.t * 2) * 0.3;
      g.addColorStop(0, `rgba(222,187,115,${o})`); g.addColorStop(1, 'rgba(222,187,115,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 5, 0, 7); ctx.fill();
    }
    requestAnimationFrame(draw);
  })();
})();

observe();
  
