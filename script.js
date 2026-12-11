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

// ---------- illustrated sample artwork (SVG) - replaced by your real photos when listed in `photos` ----------
const PAL = [['#FBEFE6', '#F2C9C4', '#C9956B', '#7A4A52'], ['#FDF1F1', '#E9B3B8', '#8DA58A', '#B76E79'], ['#2E1D3A', '#5A2E4E', '#E2C078', '#F6E7D2']];
const MOTIF = ['scene', 'couple', 'islamic', 'islamic', 'resin', 'shadow', 'couple', 'balloons', 'couple', 'baby', 'grad', 'scene', 'name', 'scene', 'invite', 'invite', 'hamper', 'bouquet', 'bouquet', 'bouquet', 'hamper', 'hamper', 'islamic', 'clock', 'resin'];
const flower = (x, y, r, c, m) => { let s = ''; for (let i = 0; i < 6; i++) s += `<ellipse cx="${x}" cy="${y - r * 0.7}" rx="${r * 0.45}" ry="${r * 0.75}" fill="${c}" opacity=".92" transform="rotate(${i * 60} ${x} ${y})"/>`; return s + `<circle cx="${x}" cy="${y}" r="${r * 0.33}" fill="${m}"/>`; };
const heart = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 12C-22-14-40 6-20 26 -10 36 0 42 0 42S10 36 20 26C40 6 22-14 0 12Z" fill="${f}"/>`;
const MOTIFS = {
  scene: (a, b, c, d) => `<circle cx="140" cy="85" r="27" fill="${c}" opacity=".85"/><path d="M0 170Q60 110 120 160T200 140V250H0Z" fill="${d}" opacity=".3"/><path d="M0 200Q70 150 130 195T200 180V250H0Z" fill="${d}" opacity=".55"/><path d="M0 230Q80 190 200 225V250H0Z" fill="${d}"/><path d="M40 60q6-8 12 0M62 48q6-8 12 0" stroke="${d}" fill="none" stroke-width="2"/>`,
  couple: (a, b, c, d) => heart(100, 38, 1.1, c) + `<circle cx="76" cy="150" r="13" fill="${d}"/><circle cx="124" cy="150" r="13" fill="${d}"/><path d="M56 250V190q0-26 20-26t20 26v60zM104 250V190q0-26 20-26t20 26v60z" fill="${d}"/><circle cx="40" cy="70" r="2.5" fill="${c}"/><circle cx="165" cy="100" r="3" fill="${c}"/><circle cx="150" cy="40" r="2" fill="${c}"/>`,
  islamic: (a, b, c, d) => `<path d="M92 26a20 20 0 1 0 24 30a16 16 0 1 1-24-30z" fill="${c}"/><g transform="translate(100 140)" fill="none" stroke="${c}" stroke-width="3"><rect x="-52" y="-52" width="104" height="104"/><rect x="-52" y="-52" width="104" height="104" transform="rotate(45)"/><circle r="34" stroke="${d}"/><circle r="16" stroke="${d}"/><circle r="5" fill="${c}"/></g>`,
  resin: (a, b, c, d) => `<path d="M0 90C50 40 90 150 200 80V250H0Z" fill="${b}"/><path d="M0 140C60 100 120 190 200 130V250H0Z" fill="${c}" opacity=".55"/><path d="M0 195C70 160 130 235 200 180V250H0Z" fill="${d}" opacity=".5"/><path d="M0 120C60 80 110 170 200 105" stroke="#F2DDA8" stroke-width="2.5" fill="none"/><path d="M0 170C70 135 120 215 200 155" stroke="#fff" stroke-opacity=".5" stroke-width="1.5" fill="none"/><circle cx="60" cy="70" r="5" fill="#fff" opacity=".5"/><circle cx="150" cy="190" r="7" fill="#fff" opacity=".4"/>`,
  shadow: (a, b, c, d) => [0, 1, 2, 3].map((i) => `<path d="M0 ${105 + i * 30}L50 ${70 + i * 30}L100 ${118 + i * 22}L150 ${62 + i * 30}L200 ${105 + i * 30}V250H0Z" fill="${[b, c, d, a][i]}" opacity=".95" style="filter:drop-shadow(0 -3px 4px rgba(0,0,0,.35))"/>`).join('') + `<circle cx="150" cy="45" r="16" fill="${c}"/>`,
  balloons: (a, b, c, d) => [[68, 90, b], [112, 68, c], [142, 108, d]].map(([x, y, f]) => `<path d="M${x} ${y + 30}Q${x} ${y + 110} 100 225" stroke="${d}" fill="none" stroke-width="1.5"/><ellipse cx="${x}" cy="${y}" rx="24" ry="30" fill="${f}"/><ellipse cx="${x - 8}" cy="${y - 10}" rx="5" ry="9" fill="#fff" opacity=".45"/>`).join('') + `<circle cx="40" cy="190" r="3" fill="${c}"/><circle cx="165" cy="200" r="3" fill="${b}"/><circle cx="30" cy="120" r="2.5" fill="${d}"/>`,
  baby: (a, b, c, d) => `<path d="M118 42a42 42 0 1 0 32 74a34 34 0 1 1-32-74z" fill="${c}"/><path d="M50 70l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1z" fill="${c}"/><ellipse cx="70" cy="205" rx="48" ry="22" fill="#fff" opacity=".85"/><ellipse cx="115" cy="195" rx="40" ry="28" fill="#fff" opacity=".85"/><ellipse cx="150" cy="212" rx="38" ry="18" fill="#fff" opacity=".85"/><circle cx="150" cy="60" r="2.5" fill="${d}"/>`,
  grad: (a, b, c, d) => `<path d="M100 85L28 122l72 36 72-36z" fill="${d}"/><path d="M58 142v34q42 26 84 0v-34l-42 20z" fill="${c}"/><path d="M166 124v42" stroke="${c}" stroke-width="3"/><circle cx="166" cy="170" r="5" fill="${c}"/><rect x="60" y="205" width="80" height="18" rx="9" fill="${b}"/>`,
  name: (a, b, c, d) => `<text x="100" y="125" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-size="40" fill="${d}">Your</text><text x="100" y="170" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-size="44" fill="${c}">Name</text><path d="M50 195h100" stroke="${c}"/>` + heart(100, 205, 0.35, c),
  invite: (a, b, c, d) => `<rect x="22" y="22" width="156" height="206" rx="4" fill="none" stroke="${c}" stroke-width="2"/><rect x="30" y="30" width="140" height="190" rx="2" fill="none" stroke="${c}" stroke-opacity=".5"/>` + flower(100, 66, 15, b, c) + `<text x="100" y="125" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-style="italic" font-size="34" fill="${d}">Save</text><text x="100" y="150" text-anchor="middle" font-family="Jost,sans-serif" font-size="11" letter-spacing="3" fill="${d}">THE DATE</text><path d="M70 172h60" stroke="${c}"/>` + heart(100, 185, 0.3, c),
  hamper: (a, b, c, d) => flower(70, 108, 16, b, c) + `<rect x="40" y="150" width="120" height="80" rx="6" fill="${c}"/><rect x="34" y="128" width="132" height="30" rx="6" fill="${b}"/><rect x="94" y="128" width="12" height="102" fill="${d}"/><path d="M100 128C66 82 56 118 100 128C144 118 134 82 100 128Z" fill="${d}"/><circle cx="100" cy="124" r="7" fill="${d}"/><path d="M135 100l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" fill="${c}"/>`,
  bouquet: (a, b, c, d) => `<path d="M100 235L68 128M100 235L100 112M100 235L132 128" stroke="${c}" stroke-width="3" fill="none"/>` + flower(68, 118, 20, b, d) + flower(132, 118, 20, b, d) + flower(100, 90, 25, c, d) + flower(100, 140, 14, d, b) + `<path d="M52 160L148 160L100 242Z" fill="${b}"/><path d="M52 160L100 242L120 160z" fill="${c}" opacity=".5"/><path d="M84 170h32" stroke="${d}" stroke-width="3"/>`,
  clock: (a, b, c, d) => `<circle cx="100" cy="125" r="72" fill="${b}" stroke="${c}" stroke-width="6"/><path d="M40 125C60 90 90 160 160 120" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/>` + Array.from({ length: 12 }, (_, i) => `<line x1="100" y1="62" x2="100" y2="${i % 3 ? 68 : 74}" stroke="${d}" stroke-width="2.5" transform="rotate(${i * 30} 100 125)"/>`).join('') + `<path d="M100 125V80M100 125L130 140" stroke="${d}" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="125" r="5" fill="${c}"/>`,
};
function svgArt(ci, v) {
  const [a, b, c, d] = PAL[v % 3], k = ci * 3 + v;
  return `<svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="filter:hue-rotate(${[0, -14, 10, 22][ci % 4]}deg)"><defs><linearGradient id="g${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="250" fill="url(#g${k})"/>${MOTIFS[MOTIF[ci]](a, b, c, d)}</svg>`;
}
function art(ci, v, j = 0) {
  const name = categories[ci][0], src = photos[name] && photos[name][j] || (photos[name] && photos[name][0]);
  if (src) return `<div class="art"><img src="${src}" alt="${name}" loading="lazy"></div>`;
  return `<div class="art" role="img" aria-label="${name}">${svgArt(ci, v)}<span class="shine"></span></div>`;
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
$('skip').onclick = () => { document.documentElement.style.setProperty('--hd', '0s'); $('intro').classList.add('skipped'); };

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
    <div class="card">${art(active, j, j)}<div class="card-body"><b>${d.n} design</b><span>${inr(c[2] + d.extra)}</span>
    <button class="btn small gold" data-order="${active}" data-d="${j}">🛍️ Order this</button></div></div>`).join('') + '</div>';
  p.classList.add('open');
}
$('cats').innerHTML = categories.map((c, i) => `<div class="reveal" style="transition-delay:${(i % 4) * 0.05}s"><button class="card cat" data-i="${i}">${art(i, i % 3)}<div class="card-body"><b>${c[0]}</b><span>from ${inr(c[2])}</span></div></button></div>`).join('');
function pickCategory(i) { active = active === i ? null : i; renderChips(); renderDesigns(); }
$('chips').onclick = (e) => { const b = e.target.closest('.chip'); if (b) pickCategory(+b.dataset.i); };
$('cats').onclick = (e) => { const b = e.target.closest('.card'); if (b) { active = +b.dataset.i; renderChips(); renderDesigns(); $('collections').scrollIntoView({ behavior: 'smooth' }); } };
$('designs').onclick = (e) => { const b = e.target.closest('[data-order]'); if (b) prefillOrder(+b.dataset.order, +b.dataset.d); };
function prefillOrder(ci, di) {
  $('oCat').value = categories[ci][0]; $('oDesign').value = designs[di].n;
  $('order').scrollIntoView({ behavior: 'smooth' });
}
renderChips();

/* ---------- hanging wall, strip, selected works, zoom (FLIP) ---------- */
const wallIdx = wallFrames.map((n) => categories.findIndex((c) => c[0] === n)).filter((i) => i >= 0);
const worksIdx = [4, 2, 16, 18, 23, 1];
const wire = '<svg class="wire" viewBox="0 0 80 46" aria-hidden="true"><path d="M40 0v8M40 8L10 46M40 8l30 38" stroke="#D4AF6E" fill="none" stroke-width="1.6"/><circle cx="40" cy="7" r="3.5" fill="#E8C98B"/></svg>';
$('hangers').innerHTML = wallIdx.map((ci, k) => `<button class="hang" style="--d:calc(var(--hd,3.3s) + ${k * 0.14}s)" data-ci="${ci}" aria-label="View ${categories[ci][0]}">${wire}<div class="wslot"><div class="wframe wf${k % 3}" data-v="${ci % 3}">${art(ci, ci % 3)}</div></div><small>${categories[ci][0]}</small></button>`).join('');
$('works-grid').innerHTML = worksIdx.map((ci, k) => `<div class="reveal" style="transition-delay:${(k % 3) * 0.1}s"><button class="work" data-ci="${ci}"><div class="wframe wf${k % 3}" data-v="${(ci + 1) % 3}">${art(ci, (ci + 1) % 3)}</div><b>${categories[ci][0]}</b><span>from ${inr(categories[ci][2])}</span></button></div>`).join('');
$('collage').innerHTML = Array.from({ length: 40 }, (_, i) => `<div class="wframe wf${i % 3}">${art((i * 7) % 25, i % 3)}</div>`).join('');
const reelItems = categories.map((c, i) => `<div class="mf"><div class="wframe wf${i % 3}">${art(i, i % 3)}</div></div>`).join('');
$('strip').innerHTML = `<div class="track">${reelItems}${reelItems}</div>`;

let cur = null, dsel = 0, srcFrame = null, bigFrame = null, cls = 'wf0', raf = 0;
const zoom = $('zoom'), big = $('big');
const delta = (from, to) => `translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width},${from.height / to.height})`;
function zInfo() {
  const c = categories[cur];
  $('zName').textContent = c[0];
  $('zChips').innerHTML = designs.map((d, j) => `<button class="chip${j === dsel ? ' on' : ''}" data-j="${j}">${d.n}</button>`).join('');
  $('zPrice').textContent = inr(c[2] + designs[dsel].extra);
}
function paintBig() {
  big.innerHTML = `<div class="wframe ${cls}">${art(cur, dsel, dsel)}</div><div class="lens" id="lens"><div class="lens-in" id="lensIn">${art(cur, dsel, dsel)}</div></div><span class="call c1">Hand-finished frame</span><span class="call c2">Premium print &amp; mount</span>`;
  bigFrame = big.firstChild;
}
function lensLoop(t) {
  if (cur === null) return;
  const W = bigFrame.offsetWidth, H = bigFrame.offsetHeight, s = t / 1000, R = 48, K = 2.4;
  const cx = W * (0.5 + 0.3 * Math.sin(s * 0.9)), cy = H * (0.5 + 0.3 * Math.sin(s * 0.65 + 1));
  const lens = $('lens'), li = $('lensIn');
  if (lens) { lens.style.left = cx - R + 'px'; lens.style.top = cy - R + 'px'; li.style.width = W * K + 'px'; li.style.height = H * K + 'px'; li.style.transform = `translate(${R - cx * K}px,${R - cy * K}px)`; }
  raf = requestAnimationFrame(lensLoop);
}
function openZoom(ci, el) {
  cur = ci; srcFrame = el; dsel = +el.dataset.v; cls = [...el.classList].find((c) => /^wf\d/.test(c)) || 'wf0';
  zInfo(); paintBig();
  const from = srcFrame.getBoundingClientRect();
  zoom.classList.add('show'); zoom.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  const to = bigFrame.getBoundingClientRect();
  bigFrame.style.transition = 'none'; bigFrame.style.transform = delta(from, to); srcFrame.style.visibility = 'hidden';
  bigFrame.getBoundingClientRect();
  bigFrame.style.transition = 'transform .8s cubic-bezier(.22,1,.36,1)'; bigFrame.style.transform = 'none';
  cancelAnimationFrame(raf); raf = requestAnimationFrame(lensLoop); $('zClose').focus();
}
function closeZoom() {
  if (cur === null) return;
  const from = srcFrame.getBoundingClientRect(), to = bigFrame.getBoundingClientRect(), f = srcFrame;
  bigFrame.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)'; bigFrame.style.transform = delta(from, to);
  zoom.classList.remove('show'); zoom.setAttribute('aria-hidden', 'true'); cur = null; cancelAnimationFrame(raf);
  setTimeout(() => { f.style.visibility = ''; document.body.style.overflow = ''; }, 650);
}
$('hangers').onclick = (e) => { const b = e.target.closest('.hang'); if (b) openZoom(+b.dataset.ci, b.querySelector('.wframe')); };
$('works-grid').onclick = (e) => { const b = e.target.closest('.work'); if (b) openZoom(+b.dataset.ci, b.querySelector('.wframe')); };
$('zChips').onclick = (e) => { const b = e.target.closest('.chip'); if (b) { dsel = +b.dataset.j; zInfo(); paintBig(); } };
$('zClose').onclick = closeZoom;
zoom.onclick = (e) => { if (e.target === zoom || e.target.classList.contains('zoom-in')) closeZoom(); };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeZoom(); });
$('zOrder').onclick = () => { const ci = cur, d = dsel; closeZoom(); setTimeout(() => prefillOrder(ci, d), 700); };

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
  size(); 