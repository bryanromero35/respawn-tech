window.addEventListener('DOMContentLoaded', () => {
  loadPersistedData();
  renderNavAuth();
  renderProducts();
  updateCartUI();
  initCookieBanner();

  // Cerrar menú de cuenta al hacer clic fuera
  document.addEventListener('click', (e) => {
    const wrapper = document.getElementById('userMenuWrapper');
    if (wrapper && !wrapper.contains(e.target)) {
      wrapper.classList.remove('open');
    }
  });

  // Filtros de pestañas
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.addEventListener('click', () => setCategory(btn.dataset.cat));
  });

  // Buscador en vivo
  document.getElementById('searchToggleBtn').addEventListener('click', openSearchBar);
  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderProducts();
    if (state.searchQuery.trim().length > 0) {
      document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // Botón carrito y menú móvil
  document.getElementById('openCartBtn').addEventListener('click', openCart);
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('mobile-open');
  });
  document.getElementById('hardwareMenuBtn').addEventListener('click', () => {
    document.getElementById('hardwareDropdownItem').classList.toggle('open');
  });

  // FORMULARIO: INICIAR SESIÓN
  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('loginError');
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
      errEl.textContent = 'Ingresa tu correo electrónico y contraseña.';
      errEl.classList.add('visible');
      return;
    }

    const found = state.users.find(u => u.email.toLowerCase() === email && u.password === password);
    if (!found) {
      errEl.textContent = 'Credenciales incorrectas. Verifica tus datos o usa los botones Demo / Crear Cuenta.';
      errEl.classList.add('visible');
      return;
    }

    errEl.classList.remove('visible');
    document.getElementById('loginForm').reset();
    completeAuthSuccess(found, `BIENVENIDO, ${found.fullName.toUpperCase()} (${found.accountType})`);
  });

  // FORMULARIO: CREAR CUENTA (B2C O B2B)
  document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('registerError');

    const accountType = state.regClientType;
    const fullName = document.getElementById('regFullName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    const department = document.getElementById('regDepartment').value;
    const municipality = document.getElementById('regMunicipality').value.trim();
    const address = document.getElementById('regAddress').value.trim();

    if (!fullName || !email || !phone || !password || !municipality || !address) {
      errEl.textContent = 'Completa todos los campos obligatorios de contacto y dirección de entrega.';
      errEl.classList.add('visible');
      return;
    }

    if (password.length < 4) {
      errEl.textContent = 'La contraseña debe tener al menos 4 caracteres.';
      errEl.classList.add('visible');
      return;
    }

    if (state.users.some(u => u.email.toLowerCase() === email)) {
      errEl.textContent = 'Este correo electrónico ya está registrado. Por favor inicia sesión.';
      errEl.classList.add('visible');
      return;
    }

    const newUser = {
      id: 'usr-' + Date.now(),
      accountType,
      fullName,
      email,
      phone,
      password,
      department,
      municipality,
      address
    };

    if (accountType === 'B2B') {
      const razonSocial = document.getElementById('regRazonSocial').value.trim();
      const nit = document.getElementById('regNit').value.trim();
      const nrc = document.getElementById('regNrc').value.trim();
      const fiscalAddress = document.getElementById('regFiscalAddress').value.trim();

      if (!razonSocial || !nit || !nrc || !fiscalAddress) {
        errEl.textContent = 'Para cuentas empresariales B2B debes completar Razón Social, NIT, NRC y Dirección Fiscal / Correo DTE.';
        errEl.classList.add('visible');
        return;
      }
      newUser.razonSocial = razonSocial;
      newUser.nit = nit;
      newUser.nrc = nrc;
      newUser.fiscalAddress = fiscalAddress;
    }

    errEl.classList.remove('visible');
    state.users.push(newUser);
    saveUsers();
    document.getElementById('registerForm').reset();
    setRegisterClientType('B2C');

    completeAuthSuccess(newUser, `CUENTA ${accountType} CREADA: ${newUser.fullName.toUpperCase()}`);
  });

  // FORMULARIO: CONFIRMAR CHECKOUT
  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('checkoutError');
    const u = state.currentUser;
    if (!u) {
      openAuthModal('login', true);
      return;
    }

    const fullName = document.getElementById('chkFullName').value.trim();
    const email = document.getElementById('chkEmail').value.trim();
    const phone = document.getElementById('chkPhone').value.trim();
    const department = document.getElementById('chkDepartment').value;
    const municipality = document.getElementById('chkMunicipality').value.trim();
    const address = document.getElementById('chkAddress').value.trim();
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const acceptedTerms = document.getElementById('chkAcceptTerms').checked;

    if (!fullName || !email || !phone || !municipality || !address) {
      errEl.textContent = 'Verifica que todos los campos de contacto y entrega estén completos.';
      errEl.classList.add('visible');
      return;
    }

    let b2bSummary = '';
    if (u.accountType === 'B2B') {
      const razon = document.getElementById('chkRazonSocial').value.trim();
      const nit = document.getElementById('chkNit').value.trim();
      const nrc = document.getElementById('chkNrc').value.trim();
      const fiscal = document.getElementById('chkFiscalAddress').value.trim();
      if (!razon || !nit || !nrc || !fiscal) {
        errEl.textContent = 'Completa los datos fiscales B2B (Razón Social, NIT, NRC y Dirección Fiscal) para emitir Crédito Fiscal.';
        errEl.classList.add('visible');
        return;
      }
      b2bSummary = `<div style="margin-bottom: 6px;"><strong>Razón Social:</strong> ${escapeHtml(razon)} (NIT: ${escapeHtml(nit)} · NRC: ${escapeHtml(nrc)})</div>`;
    }

    if (!acceptedTerms) {
      errEl.textContent = 'Debes aceptar los Términos y Condiciones de compra para confirmar tu orden.';
      errEl.classList.add('visible');
      return;
    }

    errEl.classList.remove('visible');

    const subtotal = getCartSubtotal();
    const shipping = calculateShipping(subtotal, department);
    const total = subtotal + shipping;
    const orderCode = `RT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowStr = new Date().toLocaleDateString('es-SV', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
    });

    const newOrder = {
      code: orderCode,
      userEmail: u.email,
      accountType: u.accountType,
      buyerName: fullName,
      department,
      municipality,
      address,
      paymentMethod,
      subtotal,
      shipping,
      total,
      date: nowStr,
      status: 'Pago Validado / En Preparación',
      items: state.cart.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price }))
    };

    state.orders.unshift(newOrder);
    saveOrders();

    state.cart = [];
    saveCart();
    updateCartUI();
    renderNavAuth();

    document.getElementById('generatedOrderCode').textContent = orderCode;
    document.getElementById('orderSummaryDetails').innerHTML = `
      <div style="margin-bottom: 6px;"><strong>Modalidad:</strong> ${u.accountType === 'B2B' ? 'Empresarial B2B (Crédito Fiscal)' : 'Particular B2C (Consumidor Final)'}</div>
      ${b2bSummary}
      <div style="margin-bottom: 6px;"><strong>Cliente:</strong> ${escapeHtml(fullName)} (${escapeHtml(email)} · ${escapeHtml(phone)})</div>
      <div style="margin-bottom: 6px;"><strong>Entrega:</strong> ${escapeHtml(address)}, ${escapeHtml(municipality)}, ${escapeHtml(department)}</div>
      <div style="margin-bottom: 6px;"><strong>Método de pago:</strong> ${escapeHtml(paymentMethod)}</div>
      <div style="margin-bottom: 6px;"><strong>Estado:</strong> <span style="color: #00F0FF;">${newOrder.status}</span></div>
      <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--border-dark); font-size: 1rem;">
        <strong>Total confirmado:</strong> <span style="color: #FF4655;">$${total.toFixed(2)} USD</span>
      </div>
    `;

    document.getElementById('checkoutFormContainer').style.display = 'none';
    document.getElementById('checkoutSuccessContainer').style.display = 'block';
  });
});

/* === EFECTO PARALLAX + GLITCH CON EL MOUSE EN EL HERO === */
(function initHeroMouseEffect() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 a 1
    const my = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 a 1

    hero.style.setProperty('--mx', mx.toFixed(3));
    hero.style.setProperty('--my', my.toFixed(3));
  });

  hero.addEventListener('mouseleave', () => {
    hero.style.setProperty('--mx', '0');
    hero.style.setProperty('--my', '0');
  });
})();