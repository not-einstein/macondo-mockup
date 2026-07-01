/* ══════════════════════════════════════════════════════════
   MACONDO COFFEE ROASTERS — mockup shared script
   Cart (localStorage), order modal, checkout flow, toast,
   mobile menu, scroll reveal, menu scrollspy.
   Mockup by SynC
   ══════════════════════════════════════════════════════════ */

/* ── Real store products (from macondocoffee.com/store) ─── */
const PRODUCTS = [
  {name:'Light Roast',    pill:'Light',    price:20, bag:'#C4562C',
   notes:'Bright citrus flavor, with hints of sweet caramel and green tea.'},
  {name:'Medium Roast',   pill:'Medium',   price:20, bag:'#F5B41F',
   notes:'Strong and sweet flavor, with a slight hint of chocolate and nutty undertones.'},
  {name:'Dark Roast',     pill:'Dark',     price:20, bag:'#2B1A12',
   notes:'Intense chocolate flavor, caramel sweetness, and hints of nutmeg.'},
  {name:'Espresso Roast', pill:'Espresso', price:20, bag:'#0E3B2E',
   notes:'Silky and balanced, with hints of caramel sweetness and citrus notes.'},
  {name:'Macondo Decaf',  pill:'Decaf',    price:20, bag:'#6B4F3A',
   notes:'Single origin, freshly roasted coffee, without the caffeine.'},
];

/* ── Real locations (from macondocoffee.com/locations) ──── */
const LOCATIONS = [
  {name:'Doral · Roastery', addr:'2494 NW 89th Place, Miami, FL 33172',             hours:'Mon–Fri 7:30am–6pm · Sat 8am–4pm · Sun 9am–3pm', tel:'305-594-3808'},
  {name:'Little Havana',    addr:'820 SW 20th Ave, Miami, FL 33135',                hours:'Mon–Sat 8:30am–6pm · Sun 8:30am–5pm',            tel:'786-860-5515'},
  {name:'Downtown Miami',   addr:'240 N. Miami Ave, Miami, FL 33128',               hours:'Mon–Fri 8am–7pm · Sat 8am–5pm · Sun 9am–4pm',    tel:'786-269-2304'},
  {name:'Kendall',          addr:'13021 SW 88th St, Miami, FL 33186',               hours:'Mon–Sun 8am–6pm',                                 tel:'305-392-1328'},
  {name:'Pinecrest',        addr:'13101 SW 89th Pl Suite 109, Miami, FL',           hours:'Mon–Sun 7am–7pm',                                 tel:'305-546-1403'},
  {name:'Wesley Chapel',    addr:'6027 Wesley Grove Blvd, Wesley Chapel, FL 33544', hours:'Mon–Tue 8am–4pm · Wed–Sun 8am–6pm',              tel:'813-991-5010'},
];

const MARIPOSA_DEFS = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <g id="mariposa">
      <path d="M50 52 C30 30, 8 22, 6 40 C4 56, 26 62, 46 56 Z" fill="#F5B41F"/>
      <path d="M50 52 C70 30, 92 22, 94 40 C96 56, 74 62, 54 56 Z" fill="#FFD25E"/>
      <path d="M50 54 C36 66, 20 78, 26 88 C32 96, 46 82, 50 66 Z" fill="#E8A614"/>
      <path d="M50 54 C64 66, 80 78, 74 88 C68 96, 54 82, 50 66 Z" fill="#F5B41F"/>
      <ellipse cx="50" cy="55" rx="3.2" ry="14" fill="#2B1A12"/>
      <path d="M48 42 C44 34, 38 30, 36 26 M52 42 C56 34, 62 30, 64 26" stroke="#2B1A12" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>
  </defs>
</svg>`;

const mariposa = (size, extra) =>
  `<svg viewBox="0 0 100 100" width="${size}" height="${size}" ${extra || ''} aria-hidden="true"><use href="#mariposa"/></svg>`;

function bagSVG(color){
  return `
  <svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <path d="M45 55 L155 55 L165 200 Q165 216 149 216 L51 216 Q35 216 35 200 Z" fill="${color}"/>
    <path d="M45 55 L155 55 L152 80 L48 80 Z" fill="rgba(0,0,0,.18)"/>
    <rect x="40" y="38" width="120" height="20" rx="7" fill="${color}" opacity=".85"/>
    <ellipse cx="100" cy="140" rx="46" ry="46" fill="#FAF4E8"/>
    <g transform="translate(78 118) scale(.44)"><use href="#mariposa"/></g>
    <text x="100" y="205" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#FAF4E8" letter-spacing="3">MACONDO</text>
  </svg>`;
}

/* ── Shared UI injected on every page ─────────────────────── */
const SHARED_UI = `
${MARIPOSA_DEFS}

<div class="drawer-backdrop" id="drawerBackdrop" onclick="closeCart()"></div>
<aside class="drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
  <div class="drawer-head">
    <h3>Your Cart ${mariposa(20, 'style="vertical-align:-2px"')}</h3>
    <button class="m-close" style="position:static" aria-label="Close cart" onclick="closeCart()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
  </div>
  <div class="drawer-items" id="drawerItems"></div>
  <div class="drawer-foot">
    <div class="sub">
      <span>Subtotal <small>Taxes &amp; shipping calculated at checkout</small></span>
      <span id="drawerTotal">$0.00</span>
    </div>
    <button class="btn btn-gold" id="checkoutBtn" onclick="openCheckout()">Checkout</button>
    <button class="btn btn-outline-dark" onclick="closeCart()">Keep Browsing</button>
  </div>
</aside>

<div class="modal-backdrop" id="orderModal" role="dialog" aria-modal="true" aria-labelledby="omTitle">
  <div class="modal">
    <button class="m-close" aria-label="Close" onclick="closeModal()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <h3 id="omTitle">How would you like to order?</h3>
    <p class="m-sub">Choose a delivery platform, or order direct for pickup — you'll pick your nearest café on the next step.</p>
    <div class="m-opts">
      <button class="m-opt" onclick="closeModal();toast('Mockup — will open the Grubhub storefront')">
        <span class="p-dot" style="background:var(--grubhub)"></span>
        <span><b>Grubhub</b><span>Delivery · full café menu</span></span>
        <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </button>
      <button class="m-opt" onclick="closeModal();toast('Mockup — will open the Uber Eats storefront')">
        <span class="p-dot" style="background:var(--ubereats)"></span>
        <span><b>Uber Eats</b><span>Delivery · live tracking</span></span>
        <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </button>
      <button class="m-opt" onclick="closeModal();toast('Mockup — will open the DoorDash storefront')">
        <span class="p-dot" style="background:var(--doordash)"></span>
        <span><b>DoorDash</b><span>Delivery · DashPass eligible</span></span>
        <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </button>
      <button class="m-opt" onclick="closeModal();toast('Mockup — direct online ordering flow')">
        <span class="p-dot" style="background:var(--gold)"></span>
        <span><b>Order Direct ${mariposa(14, 'style="vertical-align:-1px"')}</b><span>Pickup · direct from our cafés</span></span>
        <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </button>
    </div>
  </div>
</div>

<div class="modal-backdrop" id="checkoutModal" role="dialog" aria-modal="true" aria-labelledby="coTitle">
  <div class="modal">
    <button class="m-close" aria-label="Close" onclick="closeCheckout()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div id="coStep1">
      <h3 id="coTitle">Checkout</h3>
      <p class="m-sub">Mockup checkout — no payment is processed.</p>
      <div class="co-summary" id="coSummary"></div>
      <form onsubmit="event.preventDefault(); placeOrder();">
        <div class="form-grid">
          <div class="field"><label for="coName">Name</label><input id="coName" type="text" placeholder="Remedios Buendía" required></div>
          <div class="field"><label for="coEmail">Email</label><input id="coEmail" type="email" placeholder="you@email.com" required></div>
          <div class="field full"><label for="coAddr">Shipping address</label><input id="coAddr" type="text" placeholder="123 Calle Macondo, Miami, FL" required></div>
        </div>
        <button class="btn btn-gold" type="submit" style="width:100%;margin-top:22px">Place Order</button>
      </form>
    </div>
    <div id="coStep2" style="display:none;text-align:center">
      <div class="confirm-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>
      </div>
      <h3>¡Gracias! Order received</h3>
      <p class="m-sub" style="margin-bottom:0">Your freshly roasted coffee is on its way to being packed at our Doral roastery.</p>
      <div class="order-num" id="coOrderNum"></div>
      <button class="btn btn-green" style="width:100%" onclick="closeCheckout()">Done</button>
    </div>
  </div>
</div>

<div class="toast" id="toast" role="status" aria-live="polite">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>
  <span id="toastMsg"></span>
</div>`;

document.body.insertAdjacentHTML('beforeend', SHARED_UI);

/* ── Cart (persists across pages via localStorage) ───────── */
const CART_KEY = 'macondo-mockup-cart';
let cartItems = {};
try { cartItems = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch (e) { cartItems = {}; }

function saveCart(){ localStorage.setItem(CART_KEY, JSON.stringify(cartItems)); }

function addToCart(name){
  const product = PRODUCTS.find(p => p.name === name);
  if (!product) return;
  const item = cartItems[name] || (cartItems[name] = {qty:0, price:product.price, bag:product.bag});
  item.qty++;
  saveCart();
  renderCart();
  toast(`${name} added to cart`);
}

function changeQty(name, delta){
  const item = cartItems[name];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) delete cartItems[name];
  saveCart();
  renderCart();
}

function cartCount(){ return Object.values(cartItems).reduce((n,i) => n + i.qty, 0); }
function cartTotal(){ return Object.entries(cartItems).reduce((s,[,i]) => s + i.qty * i.price, 0); }

function renderCart(){
  const count = cartCount();
  document.querySelectorAll('.cart-count').forEach(b => {
    b.textContent = count;
    b.classList.toggle('show', count > 0);
  });
  document.getElementById('drawerTotal').textContent = '$' + cartTotal().toFixed(2);
  document.getElementById('checkoutBtn').style.display = count ? '' : 'none';

  const list = document.getElementById('drawerItems');
  list.innerHTML = count === 0
    ? `<div class="drawer-empty">Your cart is empty.<br>Follow the butterflies to the coffee ${mariposa(15, 'style="vertical-align:-2px"')}</div>`
    : Object.entries(cartItems).map(([name, i]) => `
      <div class="d-item">
        <span class="thumb">${bagSVG(i.bag)}</span>
        <span class="d-info"><b>${name}</b><span>$${i.price.toFixed(2)} / bag</span></span>
        <span class="qty-ctrl">
          <button aria-label="Remove one ${name}" onclick="changeQty('${name}',-1)">−</button>
          <span class="q">${i.qty}</span>
          <button aria-label="Add one ${name}" onclick="changeQty('${name}',1)">+</button>
        </span>
        <span class="d-line">$${(i.qty * i.price).toFixed(2)}</span>
      </div>`).join('');
}

const drawer = document.getElementById('cartDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
function openCart(){
  renderCart();
  drawer.classList.add('open');
  drawerBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  drawer.querySelector('.m-close').focus();
}
function closeCart(){
  drawer.classList.remove('open');
  drawerBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Checkout flow (mock) ─────────────────────────────────── */
const checkoutModal = document.getElementById('checkoutModal');
function openCheckout(){
  closeCart();
  const entries = Object.entries(cartItems);
  document.getElementById('coSummary').innerHTML = entries.map(([name, i]) =>
    `<div class="co-line"><span>${name} × ${i.qty}</span><span>$${(i.qty*i.price).toFixed(2)}</span></div>`
  ).join('') + `<div class="co-line total"><span>Total</span><span>$${cartTotal().toFixed(2)}</span></div>`;
  document.getElementById('coStep1').style.display = '';
  document.getElementById('coStep2').style.display = 'none';
  checkoutModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  checkoutModal.querySelector('.m-close').focus();
}
function placeOrder(){
  const num = 'MC-' + String(Math.floor(1000 + Math.random() * 9000));
  document.getElementById('coOrderNum').textContent = 'Order ' + num + ' — confirmation sent to your email';
  document.getElementById('coStep1').style.display = 'none';
  document.getElementById('coStep2').style.display = '';
  cartItems = {};
  saveCart();
  renderCart();
}
function closeCheckout(){
  checkoutModal.classList.remove('open');
  document.body.style.overflow = '';
}
checkoutModal.addEventListener('click', e => { if (e.target === checkoutModal) closeCheckout(); });

/* ── Order-platform modal ─────────────────────────────────── */
const modal = document.getElementById('orderModal');
let lastFocus = null;
function openModal(){
  lastFocus = document.activeElement;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.m-close').focus();
}
function closeModal(){
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
[modal, checkoutModal].forEach(m => m.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const focusable = [...m.querySelectorAll('button, input')].filter(el => el.offsetParent !== null);
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
}));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape'){ closeModal(); closeMobile(); closeCart(); closeCheckout(); }
});

/* ── Toast ────────────────────────────────────────────────── */
let toastTimer;
function toast(msg){
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ── Mobile menu ──────────────────────────────────────────── */
function openMobile(){
  const m = document.getElementById('mmenu');
  if (!m) return;
  m.classList.add('open');
  document.getElementById('hamburgerBtn').setAttribute('aria-expanded','true');
  document.body.style.overflow = 'hidden';
  m.querySelector('.m-close').focus();
}
function closeMobile(){
  const m = document.getElementById('mmenu');
  if (!m || !m.classList.contains('open')) return;
  m.classList.remove('open');
  document.getElementById('hamburgerBtn').setAttribute('aria-expanded','false');
  document.body.style.overflow = '';
}

/* ── Scroll reveal ────────────────────────────────────────── */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
}, {threshold:.1});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ── Menu page scrollspy (chips) ──────────────────────────── */
const chips = document.querySelectorAll('.menu-nav .chip');
if (chips.length){
  const targets = [...chips].map(c => document.querySelector(c.getAttribute('data-target'))).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting){
        chips.forEach(c => c.classList.toggle('active', c.getAttribute('data-target') === '#' + en.target.id));
      }
    });
  }, {rootMargin:'-30% 0px -60% 0px'});
  targets.forEach(t => spy.observe(t));
  chips.forEach(c => c.addEventListener('click', () => {
    const t = document.querySelector(c.getAttribute('data-target'));
    if (t) t.scrollIntoView({behavior:'smooth'});
  }));
}

renderCart();
