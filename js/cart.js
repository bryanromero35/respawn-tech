function calculateShipping(subtotal, department) {
  if (subtotal === 0) return 0;
  if (subtotal >= 150) return 0;
  return department === 'San Salvador' ? 3.50 : 5.50;
}

function getCartSubtotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = state.cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`AGREGADO AL CARRITO: ${product.name}`);
}

function updateQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter(i => i.id !== productId);
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartCount').textContent = totalItems;

  const dept = state.currentUser ? state.currentUser.department : 'San Salvador';
  const subtotal = getCartSubtotal();
  const shipping = calculateShipping(subtotal, dept);
  const total = subtotal + shipping;

  document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('cartShipping').textContent = shipping === 0 && subtotal > 0 ? 'GRATIS' : `$${shipping.toFixed(2)}`;
  document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;

  const container = document.getElementById('cartItemsContainer');
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <p style="font-weight: 700; color: #ECE8E1; margin-bottom: 6px;">TU CARRITO ESTÁ VACÍO</p>
        <p style="font-size: 0.84rem;">Selecciona tarjetas gráficas, procesadores o periféricos del catálogo para armar tu orden.</p>
      </div>`;
    return;
  }

  container.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-thumb">
        ${item.image ? `<img src="${item.image}" alt="${item.name}">` : getProductSVG(item.svgType)}
      </div>
      <div>
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)} USD</div>
        <div class="cart-item-controls">
          <div class="qty-box">
            <button class="qty-btn" type="button" onclick="updateQty('${item.id}', -1)">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" type="button" onclick="updateQty('${item.id}', 1)">+</button>
          </div>
          <button class="remove-btn" type="button" onclick="removeFromCart('${item.id}')">ELIMINAR</button>
        </div>
      </div>
    </div>
  `).join('');
}

function openCart() {
  closeAllOverlays();
  document.getElementById('overlay').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
}

function handleProceedToCheckout() {
  if (state.cart.length === 0) {
    showToast('Agrega al menos un producto al carrito para continuar.');
    return;
  }
  if (!state.currentUser) {
    openAuthModal('login', true);
    return;
  }
  openCheckoutModal();
}

function openCheckoutModal() {
  const u = state.currentUser;
  if (!u) {
    openAuthModal('login', true);
    return;
  }
  closeAllOverlays();

  const isB2B = u.accountType === 'B2B';
  const badgeClass = isB2B ? 'role-badge--b2b' : 'role-badge--b2c';

  document.getElementById('checkoutAccountBanner').innerHTML = `
    <div>
      <div style="font-size: 0.7rem; letter-spacing: 0.12em; color: var(--text-muted-dark); text-transform: uppercase;">MODALIDAD DE FACTURACIÓN ACTIVA</div>
      <div style="font-size: 0.92rem; font-weight: 800; color: var(--text-white);">
        ${isB2B ? 'COMPROBANTE DE CRÉDITO FISCAL (B2B EMPRESARIAL)' : 'FACTURA CONSUMIDOR FINAL (B2C PARTICULAR)'}
      </div>
    </div>
    <span class="role-badge ${badgeClass}">${u.accountType}</span>
  `;

  document.getElementById('chkNameLabel').textContent = isB2B ? 'Persona de Contacto *' : 'Nombre Completo *';
  document.getElementById('chkFullName').value = u.fullName || '';
  document.getElementById('chkEmail').value = u.email || '';
  document.getElementById('chkPhone').value = u.phone || '';
  document.getElementById('chkDepartment').value = u.department || 'San Salvador';
  document.getElementById('chkMunicipality').value = u.municipality || '';
  document.getElementById('chkAddress').value = u.address || '';

  const b2bBox = document.getElementById('chkB2BFields');
  b2bBox.classList.toggle('visible', isB2B);
  if (isB2B) {
    document.getElementById('chkRazonSocial').value = u.razonSocial || '';
    document.getElementById('chkNit').value = u.nit || '';
    document.getElementById('chkNrc').value = u.nrc || '';
    document.getElementById('chkFiscalAddress').value = u.fiscalAddress || '';
  }

  document.getElementById('chkAcceptTerms').checked = false;
  document.getElementById('checkoutError').classList.remove('visible');
  document.getElementById('checkoutFormContainer').style.display = 'block';
  document.getElementById('checkoutSuccessContainer').style.display = 'none';

  updateCheckoutTotals();

  document.getElementById('overlay').classList.add('open');
  document.getElementById('checkoutModal').classList.add('open');
}

function updateCheckoutTotals() {
  const subtotal = getCartSubtotal();
  const dept = document.getElementById('chkDepartment').value;
  const shipping = calculateShipping(subtotal, dept);
  const total = subtotal + shipping;

  document.getElementById('chkSubtotalVal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('chkShippingLabel').textContent = `Envío (${dept} · Gratis en pedidos ≥ $150)`;
  document.getElementById('chkShippingVal').textContent = shipping === 0 ? 'GRATIS' : `$${shipping.toFixed(2)}`;
  document.getElementById('chkTotalVal').textContent = `$${total.toFixed(2)} USD`;
}

function addFrierenEditionToCart() {
  addToCart('gpu-rtx-5070ti-frieren');
}