/* ============================================================
   VOLTIQUEX — MAIN JAVASCRIPT
   Handles: Product Data, Cart, Filters, UI interactions
   ============================================================ */

/* ============================================================
   ██████╗ ██████╗  ██████╗ ██████╗ ██╗   ██╗ ██████╗████████╗
   ██╔══██╗██╔══██╗██╔═══██╗██╔══██╗██║   ██║██╔════╝╚══██╔══╝
   ██████╔╝██████╔╝██║   ██║██║  ██║██║   ██║██║        ██║
   ██╔═══╝ ██╔══██╗██║   ██║██║  ██║██║   ██║██║        ██║
   ██║     ██║  ██║╚██████╔╝██████╔╝╚██████╔╝╚██████╗   ██║
   ╚═╝     ╚═╝  ╚═╝ ╚═════╝ ╚═════╝  ╚═════╝  ╚═════╝   ╚═╝
   ============================================================
   
   HOW TO ADD A NEW PRODUCT:
   ─────────────────────────
   1. Find the `products` array below.
   2. Copy any existing product object.
   3. Change the `id` to a unique number (e.g. 13, 14...).
   4. Fill in: name, price, category, description, stock, emoji.
   5. For `image`: use a URL like "https://via.placeholder.com/300"
      OR leave it as "" to use the emoji placeholder.
   6. Save the file. Done!

   HOW TO REMOVE A PRODUCT:
   ─────────────────────────
   Delete the entire { ... } object for that product from the array.
   Make sure the commas between objects stay correct.

   HOW TO UPDATE PRODUCT INFO:
   ────────────────────────────
   Find the product by its `id` or `name` in the array and edit
   any field directly (price, description, stock, etc.).

   HOW TO CHANGE A PRODUCT IMAGE:
   ────────────────────────────────
   Change the `image` field to a new URL or file path.
   Example: image: "images/headphone-v2.jpg"
   ============================================================ */

const products = [
  /* ── ELECTRONICS ── */
  {
    id: 1,
    name: "ProBass X7 Headphones",
    category: "Electronics",
    price: 2499,
    oldPrice: 3200,
    description: "40mm drivers, active noise cancellation, 30hr battery, foldable design.",
    stock: 15,
    badge: "Sale",
    emoji: "🎧",
    image: "https://placehold.co/400x400/1a1a2e/9d5cf6?text=Headphones"
  },
  {
    id: 2,
    name: "TurboCharge 65W GaN",
    category: "Electronics",
    price: 890,
    oldPrice: null,
    description: "GaN technology, 3-port fast charger. Charges phone from 0–50% in 25 min.",
    stock: 42,
    badge: "New",
    emoji: "⚡",
    image: "https://placehold.co/400x400/1a1a2e/9d5cf6?text=Charger"
  },
  {
    id: 3,
    name: "SmartBand Pro 5",
    category: "Electronics",
    price: 3499,
    oldPrice: 4200,
    description: "Blood oxygen, heart rate, sleep tracker, 7-day battery, IP68 waterproof.",
    stock: 8,
    badge: "Hot",
    emoji: "⌚",
    image: "https://placehold.co/400x400/1a1a2e/9d5cf6?text=SmartBand"
  },
  {
    id: 4,
    name: "NovaBuds True Wireless",
    category: "Electronics",
    price: 1850,
    oldPrice: null,
    description: "Bluetooth 5.3 earbuds, 8hr playtime + 24hr case, IPX5 rated.",
    stock: 20,
    badge: null,
    emoji: "🎵",
    image: "https://placehold.co/400x400/1a1a2e/9d5cf6?text=Earbuds"
  },

  /* ── SHOES ── */
  {
    id: 5,
    name: "AirStep Runner Pro",
    category: "Shoes",
    price: 3999,
    oldPrice: 5000,
    description: "Ultra-light mesh upper, memory foam insole, rubber outsole, unisex design.",
    stock: 12,
    badge: "Sale",
    emoji: "👟",
    image: "https://placehold.co/400x400/1a2e1a/5cf66c?text=Sneakers"
  },
  {
    id: 6,
    name: "UrbanWalk Casual",
    category: "Shoes",
    price: 2299,
    oldPrice: null,
    description: "Canvas upper, cushioned sole, everyday casual sneakers. Sizes 38–46.",
    stock: 25,
    badge: "New",
    emoji: "👟",
    image: "https://placehold.co/400x400/1a2e1a/5cf66c?text=Casual"
  },

  /* ── CLOTHING ── */
  {
    id: 7,
    name: "VoltX Premium Hoodie",
    category: "Clothing",
    price: 1699,
    oldPrice: 2100,
    description: "380 GSM fleece, kangaroo pocket, dropped shoulder fit. Sizes S–3XL.",
    stock: 30,
    badge: "Sale",
    emoji: "🧥",
    image: "https://placehold.co/400x400/2e1a2e/f66cf6?text=Hoodie"
  },
  {
    id: 8,
    name: "Minimal Graphic Tee",
    category: "Clothing",
    price: 649,
    oldPrice: null,
    description: "100% cotton, oversized fit, screen-printed design. Available in 6 colors.",
    stock: 60,
    badge: null,
    emoji: "👕",
    image: "https://placehold.co/400x400/2e1a2e/f66cf6?text=T-Shirt"
  },
  {
    id: 9,
    name: "Cargox Streetwear Pants",
    category: "Clothing",
    price: 1350,
    oldPrice: 1800,
    description: "Relaxed tapered fit, multiple pockets, durable ripstop fabric.",
    stock: 18,
    badge: "Hot",
    emoji: "👖",
    image: "https://placehold.co/400x400/2e1a2e/f66cf6?text=Pants"
  },

  /* ── DAILY NEEDS ── */
  {
    id: 10,
    name: "AquaFlow Water Bottle",
    category: "Daily Needs",
    price: 350,
    oldPrice: null,
    description: "1-litre BPA-free Tritan bottle, leak-proof, wide mouth, easy carry loop.",
    stock: 100,
    badge: null,
    emoji: "🧴",
    image: "https://placehold.co/400x400/1a2a2e/5cc8f6?text=Bottle"
  },
  {
    id: 11,
    name: "ClassicNote A5 Diary",
    category: "Daily Needs",
    price: 180,
    oldPrice: null,
    description: "200 lined pages, hardcover, elastic band closure, pen loop included.",
    stock: 75,
    badge: null,
    emoji: "📓",
    image: "https://placehold.co/400x400/1a2a2e/5cc8f6?text=Diary"
  },
  {
    id: 12,
    name: "ZenDesk USB Hub 7-Port",
    category: "Electronics",
    price: 1199,
    oldPrice: 1500,
    description: "USB-C hub: 4x USB-A, 1x HDMI 4K, 1x SD card, 100W PD pass-through.",
    stock: 22,
    badge: "Sale",
    emoji: "🔌",
    image: "https://placehold.co/400x400/1a1a2e/9d5cf6?text=USB+Hub"
  }
];

/* ============================================================
   CART SYSTEM
   ============================================================ */

// Load cart from localStorage (so it persists across pages)
let cart = JSON.parse(localStorage.getItem('voltiquex_cart')) || [];

/** Save cart to localStorage */
function saveCart() {
  localStorage.setItem('voltiquex_cart', JSON.stringify(cart));
  updateCartBadge();
}

/** Add item to cart */
function addToCart(productId, quantity = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty = Math.min(existing.qty + quantity, product.stock);
  } else {
    cart.push({ id: productId, qty: quantity });
  }
  saveCart();
  showToast(`✅ "${product.name}" added to cart!`);
}

/** Remove item from cart */
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  if (typeof renderCart === 'function') renderCart();
}

/** Update quantity in cart */
function updateCartQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  const product = products.find(p => p.id === productId);
  if (!item || !product) return;
  item.qty = Math.max(1, Math.min(item.qty + delta, product.stock));
  saveCart();
  if (typeof renderCart === 'function') renderCart();
}

/** Get total cart item count */
function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

/** Get cart total price */
function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

/** Update all cart badge counters in the page */
function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
let toastTimeout;
function showToast(message, icon = '🛒') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span class="toast-icon">${icon}</span>${message}`;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ============================================================
   NAVIGATION (shared across all pages)
   ============================================================ */
function initNav() {
  // Highlight active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });

  // Burger menu toggle
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('mobileDrawer');
  if (burger && drawer) {
    burger.addEventListener('click', () => drawer.classList.toggle('open'));
    // Close drawer when a link is clicked
    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => drawer.classList.remove('open'));
    });
  }

  updateCartBadge();
}

/* ============================================================
   PRODUCT CARD BUILDER
   ============================================================ */
function buildProductCard(product) {
  const stockLabel = product.stock === 0
    ? `<div class="stock-label out">Out of Stock</div>`
    : product.stock <= 5
    ? `<div class="stock-label low">⚠ Only ${product.stock} left</div>`
    : `<div class="stock-label">${product.stock} in stock</div>`;

  const badge = product.badge
    ? `<div class="product-badge">${product.badge}</div>` : '';

  const oldPrice = product.oldPrice
    ? `<span class="old">৳${product.oldPrice.toLocaleString()}</span>` : '';

  const imgContent = product.image
    ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
    : `<div class="emoji-placeholder">${product.emoji}</div>`;

  return `
    <div class="product-card" data-id="${product.id}" data-category="${product.category}">
      <div class="product-img-wrap">
        ${badge}
        ${imgContent}
      </div>
      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <div class="product-name" title="${product.name}">${product.name}</div>
        <div class="product-desc">${product.description}</div>
        <div class="product-footer">
          <div>
            <div class="product-price">${oldPrice}৳${product.price.toLocaleString()}</div>
            ${stockLabel}
          </div>
          <button class="add-cart-btn"
            onclick="addToCart(${product.id})"
            ${product.stock === 0 ? 'disabled' : ''}>
            ${product.stock === 0 ? 'Sold Out' : '+ Cart'}
          </button>
        </div>
      </div>
    </div>`;
}

/* ============================================================
   UTILITY
   ============================================================ */
function formatBDT(amount) {
  return '৳' + amount.toLocaleString('en-BD');
}

// Run nav init when DOM is ready
document.addEventListener('DOMContentLoaded', initNav);

/* ============================================================
   ████████╗ ██████╗      ██████╗ ██████╗
   ╚══██╔══╝██╔═══██╗    ██╔══██╗██╔═══██╗
      ██║   ██║   ██║    ██║  ██║██║   ██║
      ██║   ██║   ██║    ██║  ██║██║   ██║
      ██║   ╚██████╔╝    ██████╔╝╚██████╔╝
      ╚═╝    ╚═════╝     ╚═════╝  ╚═════╝
   
   ── FUTURE DEVELOPMENT GUIDE ──────────────────────────────
   
   1. BACKEND INTEGRATION (Node.js / Express):
      ──────────────────────────────────────────
      • Replace the `products` array with API calls:
          const res = await fetch('https://yourapi.com/products');
          const products = await res.json();
      • Use Express + MongoDB/MySQL to store products & orders.
      • Secure routes with JWT tokens.
   
   2. FIREBASE INTEGRATION (Easiest for beginners):
      ──────────────────────────────────────────────
      • npm install firebase
      • Add your Firebase config to firebase.js
      • Replace products array with Firestore queries:
          const snapshot = await getDocs(collection(db, "products"));
      • Use Firebase Auth for user login.
   
   3. PAYMENT GATEWAY — bKash:
      ───────────────────────────
      • Register at: developer.bka.sh
      • Use bKash Payment API (server-side required for security).
      • Steps: Grant Token → Create Payment → Execute Payment.
   
   4. PAYMENT GATEWAY — Nagad:
      ───────────────────────────
      • Register at: nagad.com.bd/merchant
      • Use Nagad Merchant API similarly.
      • Both gateways require a valid trade license.
   
   5. USER LOGIN SYSTEM:
      ──────────────────
      • Use Firebase Auth (Google/Email) OR build with JWT.
      • On login: store token in localStorage.
      • Protect pages by checking token on page load.
      • Link orders to user accounts via userId field.
   
   ============================================================ */
