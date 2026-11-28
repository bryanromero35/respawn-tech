function getUserOrders(email) {
  if (!email) return [];
  return state.orders.filter(o => o.userEmail.toLowerCase() === email.toLowerCase());
}

function renderNavAuth() {
  const authArea = document.getElementById('navAuthArea');

  if (!state.currentUser) {
    authArea.innerHTML = `
      <button type="button" class="login-nav-btn" onclick="openAuthModal('login')" aria-label="Iniciar sesión">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <circle cx="12" cy="8" r="4"/>
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        </svg>
        <span class="login-text">INICIAR SESIÓN</span>
      </button>
    `;
    return;
  }

  const u = state.currentUser;
  const firstName = u.fullName.split(' ')[0];
  const badgeClass = u.accountType === 'B2B' ? 'role-badge--b2b' : 'role-badge--b2c';
  const statusText = u.accountType === 'B2B' ? 'Cuenta Empresarial B2B' : 'Cuenta Particular B2C';
  const orderCount = getUserOrders(u.email).length;

  authArea.innerHTML = `
    <div class="user-menu-wrapper" id="userMenuWrapper">
      <button type="button" class="user-pill-btn" onclick="toggleUserDropdown(event)">
        <span class="user-name-label">${escapeHtml(firstName)}</span>
        <span class="role-badge ${badgeClass}">${u.accountType}</span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor"><path d="M2 4l4 4 4-4H2z"/></svg>
      </button>

      <div class="user-dropdown" role="menu">
        <div class="user-dropdown-header">
          <div class="user-dropdown-name">${escapeHtml(u.fullName)}</div>
          <div class="user-dropdown-status">
            <span class="role-badge ${badgeClass}">${u.accountType}</span>
            <span>${statusText}</span>
          </div>
        </div>
        <div class="user-dropdown-list">
          <button type="button" class="user-dropdown-item" onclick="openProfileModal('profile')">
            <span>Mi Perfil y Datos</span>
            <span>›</span>
          </button>
          <button type="button" class="user-dropdown-item" onclick="openProfileModal('orders')">
            <span>Mis Pedidos</span>
            <span class="orders-count-pill">${orderCount}</span>
          </button>
          <button type="button" class="user-dropdown-item user-dropdown-item--danger" onclick="logoutUser()">
            <span>Cerrar Sesión</span>
            <span>⎋</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function toggleUserDropdown(event) {
  event.stopPropagation();
  const wrapper = document.getElementById('userMenuWrapper');
  if (wrapper) wrapper.classList.toggle('open');
}

function closeUserDropdown() {
  const wrapper = document.getElementById('userMenuWrapper');
  if (wrapper) wrapper.classList.remove('open');
}

function openAuthModal(tab = 'login', fromCheckout = false, preselectType = null) {
  closeAllOverlays();
  state.pendingCheckoutAfterAuth = fromCheckout;
  document.getElementById('checkoutAuthNotice').classList.toggle('visible', fromCheckout);
  document.getElementById('loginError').classList.remove('visible');
  document.getElementById('registerError').classList.remove('visible');

  switchAuthTab(tab);
  if (preselectType) {
    setRegisterClientType(preselectType);
  }

  document.getElementById('overlay').classList.add('open');
  document.getElementById('authModal').classList.add('open');
}

function openB2BRegistration() {
  closeMobileNav();
  if (state.currentUser) {
    openProfileModal('profile');
    showToast(`Sesión activa como ${state.currentUser.accountType}.`);
  } else {
    openAuthModal('register', false, 'B2B');
  }
}

function switchAuthTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('tabLoginBtn').classList.toggle('active', isLogin);
  document.getElementById('tabRegisterBtn').classList.toggle('active', !isLogin);
  document.getElementById('loginTabPanel').style.display = isLogin ? 'block' : 'none';
  document.getElementById('registerTabPanel').style.display = isLogin ? 'none' : 'block';
}

function setRegisterClientType(type) {
  state.regClientType = type;
  document.getElementById('regTypeB2C').classList.toggle('active', type === 'B2C');
  document.getElementById('regTypeB2B').classList.toggle('active', type === 'B2B');
  document.getElementById('regB2BFields').classList.toggle('visible', type === 'B2B');

  const nameLabel = document.getElementById('regNameLabel');
  const nameInput = document.getElementById('regFullName');
  if (type === 'B2B') {
    nameLabel.textContent = 'Persona de Contacto *';
    nameInput.placeholder = 'Ej. Encargado de compras TI';
  } else {
    nameLabel.textContent = 'Nombre Completo *';
    nameInput.placeholder = 'Ej. Carlos Romero';
  }
}

function completeAuthSuccess(user, toastMsg) {
  state.currentUser = user;
  saveSession();
  renderNavAuth();
  updateCartUI();

  const shouldContinueCheckout = state.pendingCheckoutAfterAuth && state.cart.length > 0;
  state.pendingCheckoutAfterAuth = false;

  if (shouldContinueCheckout) {
    showToast(`${toastMsg} — Continuando al Checkout...`);
    openCheckoutModal();
  } else {
    closeAllOverlays();
    showToast(toastMsg);
  }
}

function quickDemoLogin(type) {
  const demo = state.users.find(u => u.accountType === type) || DEMO_ACCOUNTS.find(u => u.accountType === type);
  if (!demo) return;
  completeAuthSuccess(demo, `SESIÓN DEMO ${type}: ${demo.fullName}`);
}

function logoutUser() {
  closeUserDropdown();
  state.currentUser = null;
  saveSession();
  renderNavAuth();
  updateCartUI();
  showToast('SESIÓN CERRADA CORRECTAMENTE');
}

function openProfileModal(tab = 'profile') {
  if (!state.currentUser) {
    openAuthModal('login');
    return;
  }
  closeAllOverlays();
  renderProfileAndOrders();
  switchProfileTab(tab);
  document.getElementById('overlay').classList.add('open');
  document.getElementById('profileModal').classList.add('open');
}

function switchProfileTab(tab) {
  const isProfile = tab === 'profile';
  document.getElementById('tabProfileBtn').classList.toggle('active', isProfile);
  document.getElementById('tabOrdersBtn').classList.toggle('active', !isProfile);
  document.getElementById('profileTabPanel').style.display = isProfile ? 'block' : 'none';
  document.getElementById('ordersTabPanel').style.display = isProfile ? 'none' : 'block';
}

function renderProfileAndOrders() {
  const u = state.currentUser;
  if (!u) return;

  const userOrders = getUserOrders(u.email);
  document.getElementById('profileOrdersTabCount').textContent = userOrders.length;

  const badgeClass = u.accountType === 'B2B' ? 'role-badge--b2b' : 'role-badge--b2c';
  const isB2B = u.accountType === 'B2B';

  document.getElementById('profileTabPanel').innerHTML = `
    <div class="account-mode-banner">
      <div>
        <div style="font-size: 0.72rem; letter-spacing: 0.12em; color: var(--text-muted-dark); text-transform: uppercase;">TIPO DE CUENTA ACTIVA</div>
        <div style="font-weight: 800; font-size: 1rem; color: var(--text-white);">
          ${isB2B ? 'CUENTA EMPRESARIAL (B2B · CRÉDITO FISCAL)' : 'CUENTA PARTICULAR (B2C · CONSUMIDOR FINAL)'}
        </div>
      </div>
      <span class="role-badge ${badgeClass}">${u.accountType}</span>
    </div>

    <div class="form-section-title" style="margin-top: 0;">DATOS PERSONALES Y ENTREGA</div>
    <div class="profile-data-grid">
      <div class="profile-card">
        <div class="profile-card-label">${isB2B ? 'Persona de Contacto' : 'Nombre Completo'}</div>
        <div class="profile-card-val">${escapeHtml(u.fullName)}</div>
      </div>
      <div class="profile-card">
        <div class="profile-card-label">Correo Electrónico</div>
        <div class="profile-card-val">${escapeHtml(u.email)}</div>
      </div>
      <div class="profile-card">
        <div class="profile-card-label">Teléfono</div>
        <div class="profile-card-val">${escapeHtml(u.phone)}</div>
      </div>
      <div class="profile-card">
        <div class="profile-card-label">Ubicación</div>
        <div class="profile-card-val">${escapeHtml(u.municipality)}, ${escapeHtml(u.department)}</div>
      </div>
      <div class="profile-card" style="grid-column: 1 / -1;">
        <div class="profile-card-label">Dirección de Entrega</div>
        <div class="profile-card-val">${escapeHtml(u.address)}</div>
      </div>
    </div>

    ${isB2B ? `
      <div class="form-section-title">DATOS FISCALES REGISTRADOS (B2B)</div>
      <div class="profile-data-grid">
        <div class="profile-card">
          <div class="profile-card-label">Razón Social</div>
          <div class="profile-card-val">${escapeHtml(u.razonSocial || '—')}</div>
        </div>
        <div class="profile-card">
          <div class="profile-card-label">NIT / NRC</div>
          <div class="profile-card-val">${escapeHtml(u.nit || '—')} · NRC: ${escapeHtml(u.nrc || '—')}</div>
        </div>
        <div class="profile-card" style="grid-column: 1 / -1;">
          <div class="profile-card-label">Dirección Fiscal / Correo DTE</div>
          <div class="profile-card-val">${escapeHtml(u.fiscalAddress || '—')}</div>
        </div>
      </div>
    ` : ''}

    <div style="display: flex; justify-content: flex-end; margin-top: 12px;">
      <button type="button" class="val-btn val-btn--outline" style="padding: 11px 22px;" onclick="logoutUser(); closeAllOverlays();">
        CERRAR SESIÓN
      </button>
    </div>
  `;

  if (userOrders.length === 0) {
    document.getElementById('ordersTabPanel').innerHTML = `
      <div style="text-align: center; padding: 40px 16px; border: 1px solid var(--border-dark);">
        <p style="font-weight: 700; margin-bottom: 8px;">AÚN NO TIENES PEDIDOS REGISTRADOS</p>
        <p style="font-size: 0.85rem; color: var(--text-muted-dark); margin-bottom: 18px;">
          Explora nuestro catálogo y realiza tu primera orden para ver el historial y estado aquí.
        </p>
        <button type="button" class="val-btn" onclick="closeAllOverlays()">EXPLORAR CATÁLOGO</button>
      </div>
    `;
  } else {
    document.getElementById('ordersTabPanel').innerHTML = userOrders.map(ord => `
      <div class="order-card">
        <div class="order-card-head">
          <div>
            <div class="order-card-code">${ord.code}</div>
            <div style="font-size: 0.76rem; color: var(--text-muted-dark);">${ord.date} · ${ord.paymentMethod}</div>
          </div>
          <span class="order-status-pill">${ord.status}</span>
        </div>
        <div style="font-size: 0.84rem; margin-bottom: 10px;">
          ${ord.items.map(it => `<div>• ${it.qty}x ${escapeHtml(it.name)} — $${(it.price * it.qty).toFixed(2)}</div>`).join('')}
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid var(--border-dark); font-size: 0.86rem;">
          <span style="color: var(--text-muted-dark);">Entrega: ${escapeHtml(ord.department)} · Comprobante: ${ord.accountType === 'B2B' ? 'Crédito Fiscal' : 'Consumidor Final'}</span>
          <strong style="color: var(--accent-red); font-size: 1rem;">$${ord.total.toFixed(2)} USD</strong>
        </div>
      </div>
    `).join('');
  }
}