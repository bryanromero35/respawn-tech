function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const countEl = document.getElementById('resultsCount');

  const filtered = PRODUCTS.filter(p => {
    if (p.featuredOnly) return false;
    const matchCat = state.category === 'all' || p.category === state.category;
    const q = state.searchQuery.trim().toLowerCase();
    const matchSearch = !q ||
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.spec.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  countEl.textContent = `MOSTRANDO ${filtered.length} PRODUCTO${filtered.length === 1 ? '' : 'S'}`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 48px 24px; text-align: center; border: 1px solid rgba(15,25,35,0.2);">
        <p style="font-weight: 800; font-size: 1.05rem; margin-bottom: 14px;">NO SE ENCONTRARON COMPONENTES CON ESE CRITERIO</p>
        <button type="button" class="val-btn" onclick="resetFilters()">MOSTRAR TODO EL CATÁLOGO</button>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-visual" onclick="openSpecsModal('${p.id}')" title="Ver ficha técnica">
        <span class="stock-badge ${p.stock === 'BAJO PEDIDO' ? 'stock-badge--order' : ''}">${p.stock}</span>
        ${p.image ? `<img src="${p.image}" alt="${p.name}" class="product-img">` : getProductSVG(p.svgType)}
        <button type="button" class="specs-trigger-btn" onclick="event.stopPropagation(); openSpecsModal('${p.id}')">
          SPECS
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
            <path d="M7 17L17 7M17 7H8M17 7V16"/>
          </svg>
        </button>
      </div>

      <div class="product-meta">
        <span class="meta-category">${p.categoryLabel}</span>
        <span class="meta-sep">|</span>
        <span class="meta-spec">${p.spec}</span>
      </div>

      <h3 class="product-title">${p.name}</h3>
      <p class="product-desc">${p.desc}</p>

      <div class="product-footer">
        <div class="product-price">$${p.price.toFixed(2)}<small>USD</small></div>
        <button type="button" class="val-btn val-btn--dark val-btn--compact" style="max-width: 175px;" onclick="addToCart('${p.id}')">
          AGREGAR AL CARRITO
        </button>
      </div>
    </article>
  `).join('');
}

function openSpecsModal(productId) {
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;

  closeAllOverlays();
  document.getElementById('specsModalTitle').textContent = p.name;
  document.getElementById('specsModalContent').innerHTML = `
    <div style="background: #0B1219; border: 1px solid var(--border-dark); padding: 18px; display: flex; justify-content: center; margin-bottom: 18px;">
      <div style="width: 280px; display: flex; justify-content: center;">
        ${p.image ? `<img src="${p.image}" alt="${p.name}" class="product-img" style="width: 100%; height: auto;">` : getProductSVG(p.svgType)}
      </div>
    </div>
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <span class="role-badge ${p.stock === 'DISPONIBLE' ? 'role-badge--b2c' : 'role-badge--b2b'}">${p.stock}</span>
      <span style="font-family: Oswald, sans-serif; font-size: 1.6rem; color: var(--text-white);">$${p.price.toFixed(2)} USD</span>
    </div>
    <p style="font-size: 0.9rem; color: var(--text-muted-dark); margin-bottom: 18px;">${p.desc}</p>
    <div class="form-section-title" style="margin-top: 0;">ESPECIFICACIONES TÉCNICAS</div>
    <div style="border: 1px solid var(--border-dark); margin-bottom: 20px;">
      ${p.specsList.map(([k, v]) => `
        <div style="display: flex; justify-content: space-between; gap: 12px; padding: 10px 14px; border-bottom: 1px solid rgba(236,232,225,0.08); font-size: 0.84rem;">
          <span style="color: var(--text-muted-dark); font-weight: 600;">${k}</span>
          <span style="color: var(--text-white); font-weight: 700; text-align: right;">${v}</span>
        </div>
      `).join('')}
    </div>
    <button type="button" class="val-btn val-btn--compact" onclick="addToCart('${p.id}'); closeAllOverlays();">
      AGREGAR AL CARRITO — $${p.price.toFixed(2)} USD
    </button>
  `;
  document.getElementById('overlay').classList.add('open');
  document.getElementById('specsModal').classList.add('open');
}

function setCategory(cat) {
  state.category = cat;
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });
  renderProducts();
}

function selectCategoryFromNav(cat) {
  setCategory(cat);
  closeMobileNav();
  document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
}

function resetFilters() {
  state.searchQuery = '';
  document.getElementById('searchInput').value = '';
  setCategory('all');
}

function inspectRig(part) {
  const info = RIG_BLUEPRINT[part];
  if (!info) return;

  document.querySelectorAll('.rig-node-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.part === part);
  });

  ['gpu', 'cpu', 'motherboard', 'psu'].forEach(key => {
    const el = document.getElementById(`bp-${key}`);
    if (el) {
      el.setAttribute('stroke', key === part ? '#FF4655' : 'rgba(236,232,225,0.3)');
      el.setAttribute('stroke-width', key === part ? '3' : '1.5');
    }
  });

  document.getElementById('rigTelTitle').textContent = info.title;
  document.getElementById('rigTelDesc').textContent = info.desc;
  const catBtn = document.getElementById('rigCatBtn');
  catBtn.textContent = info.btnText;
  catBtn.onclick = () => selectCategoryFromNav(info.cat);
}