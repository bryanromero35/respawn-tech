const STORAGE_KEYS = {
  USERS: 'respawn_tech_users_v2',
  SESSION: 'respawn_tech_session_v2',
  ORDERS: 'respawn_tech_orders_v2',
  CART: 'respawn_tech_cart_v2',
  CONSENT: 'respawn_tech_cookie_consent_v1'
};

const state = {
  category: 'all',
  searchQuery: '',
  regClientType: 'B2C',
  pendingCheckoutAfterAuth: false,
  users: [],
  currentUser: null,
  orders: [],
  cart: []
};

function loadPersistedData() {
  try {
    const savedUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || 'null');
    if (Array.isArray(savedUsers) && savedUsers.length > 0) {
      state.users = savedUsers;
    } else {
      state.users = [...DEMO_ACCOUNTS];
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users));
    }

    const consent = getCookieConsent();

    const savedSessionEmail = consent === 'accepted' ? localStorage.getItem(STORAGE_KEYS.SESSION) : null;
    if (savedSessionEmail) {
      state.currentUser = state.users.find(
        u => u.email.toLowerCase() === savedSessionEmail.toLowerCase()
      ) || null;
    }

    const savedOrders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    state.orders = Array.isArray(savedOrders) ? savedOrders : [];

    if (consent === 'accepted') {
      const savedCart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]');
      state.cart = Array.isArray(savedCart) ? savedCart : [];
    } else {
      localStorage.removeItem(STORAGE_KEYS.CART);
      state.cart = [];
    }
  } catch (err) {
    state.users = [...DEMO_ACCOUNTS];
    state.orders = [];
    state.cart = [];
  }
}

function saveUsers() {
  try { localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(state.users)); } catch (e) {}
}

function saveSession() {
  try {
    if (state.currentUser && getCookieConsent() === 'accepted') {
      localStorage.setItem(STORAGE_KEYS.SESSION, state.currentUser.email);
    } else {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  } catch (e) {}
}

function saveOrders() {
  try { localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders)); } catch (e) {}
}

function saveCart() {
  try {
    if (getCookieConsent() === 'accepted') {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CART);
    }
  } catch (e) {}
}

function getCookieConsent() {
  try {
    return localStorage.getItem(STORAGE_KEYS.CONSENT);
  } catch (e) {
    return null;
  }
}

function initCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  if (!banner) return;
  if (!getCookieConsent()) {
    setTimeout(() => banner.classList.add('show'), 450);
  }
}

function reopenCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  if (banner) banner.classList.add('show');
}

function setCookieConsent(decision) {
  try {
    localStorage.setItem(STORAGE_KEYS.CONSENT, decision);
    if (decision === 'accepted') {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
      if (state.currentUser) {
        localStorage.setItem(STORAGE_KEYS.SESSION, state.currentUser.email);
      }
      showToast('PREFERENCIAS GUARDADAS: PERSISTENCIA ACTIVADA');
    } else {
      localStorage.removeItem(STORAGE_KEYS.CART);
      localStorage.removeItem(STORAGE_KEYS.SESSION);
      showToast('PERSISTENCIA DENEGADA: NAVEGACIÓN EN MEMORIA TEMPORAL');
    }
  } catch (e) {}

  const banner = document.getElementById('cookieBanner');
  if (banner) banner.classList.remove('show');
}

function openLegalModal(type) {
  const titles = {
    terms: 'TÉRMINOS, CONDICIONES Y GARANTÍAS',
    privacy: 'PROTECCIÓN DE DATOS PERSONALES'
  };
  const contents = {
    terms: `
      <p style="margin-bottom: 12px;"><strong>Respawn Tech S.A. de C.V.</strong> (San Salvador, El Salvador · info@respawntech.com · Tel: 7788-4455) regula las compras online bajo las modalidades <strong>B2C</strong> (consumidores particulares) y <strong>B2B</strong> (empresas e instituciones).</p>
      <p style="margin-bottom: 12px;">Todos los precios están expresados en Dólares de los Estados Unidos de América (USD). Los artículos se clasifican en <em>Disponible</em> o <em>Bajo Pedido</em>.</p>
      <p style="margin-bottom: 12px;"><strong>Garantías y Devoluciones:</strong> Todos los productos cuentan con respaldo técnico en El Salvador. En componentes de hardware podrá realizarse evaluación diagnóstica sin restringir los derechos establecidos por la legislación salvadoreña y la Defensoría del Consumidor.</p>
    `,
    privacy: `
      <p style="margin-bottom: 12px;">Los datos personales, de entrega, facturación (Razón Social, NIT, NRC) e historial de pedidos se recopilan para gestionar compras, emitir comprobantes tributarios, coordinar entregas y brindar atención posventa y garantías.</p>
      <p>Respawn Tech aplica controles de seguridad y <strong>nunca almacena códigos de seguridad (CVV)</strong> de tarjetas bancarias.</p>
    `
  };
  closeAllOverlays();
  document.getElementById('legalModalTitle').textContent = titles[type];
  document.getElementById('legalModalContent').innerHTML = contents[type];
  document.getElementById('overlay').classList.add('open');
  document.getElementById('legalModal').classList.add('open');
}

function openSearchBar() {
  const bar = document.getElementById('searchBarOverlay');
  bar.classList.toggle('open');
  if (bar.classList.contains('open')) {
    document.getElementById('searchInput').focus();
  }
}

function closeSearchBar() {
  document.getElementById('searchBarOverlay').classList.remove('open');
}

function closeAllOverlays() {
  if (typeof closeUserDropdown === 'function') closeUserDropdown();
  document.getElementById('overlay').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('authModal').classList.remove('open');
  document.getElementById('profileModal').classList.remove('open');
  document.getElementById('specsModal').classList.remove('open');
  document.getElementById('checkoutModal').classList.remove('open');
  document.getElementById('legalModal').classList.remove('open');
}

function closeMobileNav() {
  document.getElementById('navLinks').classList.remove('mobile-open');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}