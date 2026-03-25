// ═══════════════════════════════════════════════════════════════
// RetroJakesOnline - Marketplace Logic
// Search, filter, sort, and render products
// ═══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    initFilters();
    parseURLParams();
    renderProducts();
    initEventListeners();
    initMobileMenu();
});

// ─── State ────────────────────────────────────────────────────
const state = {
    searchQuery: '',
    selectedPlatforms: [],
    selectedCategories: [],
    selectedConditions: [],
    maxPrice: 200,
    sortBy: 'newest'
};

// ─── Initialize Filters ──────────────────────────────────────
function initFilters() {
    // Platform filters
    const platformSection = document.getElementById('platformFilters');
    const platformCounts = getPlatformCounts();
    const platforms = getUniquePlatforms();

    platforms.forEach(platform => {
        const label = document.createElement('label');
        label.className = 'filter-checkbox';
        label.innerHTML = `
      <input type="checkbox" value="${platform}" data-filter="platform">
      ${platform}
      <span class="count">${platformCounts[platform] || 0}</span>
    `;
        platformSection.appendChild(label);
    });

    // Category filters
    const categorySection = document.getElementById('categoryFilters');
    const categoryCounts = getCategoryCounts();
    const categoryLabels = {
        'games': '🎮 Games',
        'consoles': '🖥️ Consoles',
        'accessories': '🕹️ Accessories',
        'plush': '🧸 Plush',
        'collectibles': '⭐ Collectibles'
    };

    CATEGORIES.forEach(cat => {
        const label = document.createElement('label');
        label.className = 'filter-checkbox';
        label.innerHTML = `
      <input type="checkbox" value="${cat}" data-filter="category">
      ${categoryLabels[cat] || cat}
      <span class="count">${categoryCounts[cat] || 0}</span>
    `;
        categorySection.appendChild(label);
    });

    // Condition filters
    const conditionSection = document.getElementById('conditionFilters');
    const conditionCounts = {};
    inventory.forEach(p => {
        conditionCounts[p.condition] = (conditionCounts[p.condition] || 0) + 1;
    });

    CONDITIONS.forEach(cond => {
        const label = document.createElement('label');
        label.className = 'filter-checkbox';
        label.innerHTML = `
      <input type="checkbox" value="${cond}" data-filter="condition">
      ${cond}
      <span class="count">${conditionCounts[cond] || 0}</span>
    `;
        conditionSection.appendChild(label);
    });
}

// ─── Parse URL Parameters ─────────────────────────────────────
function parseURLParams() {
    const params = new URLSearchParams(window.location.search);

    if (params.get('search')) {
        state.searchQuery = params.get('search');
        document.getElementById('marketplaceSearch').value = state.searchQuery;
    }

    if (params.get('platform')) {
        const platform = params.get('platform');
        state.selectedPlatforms = [platform];
        const checkbox = document.querySelector(`input[data-filter="platform"][value="${platform}"]`);
        if (checkbox) checkbox.checked = true;
    }

    if (params.get('category')) {
        const category = params.get('category');
        state.selectedCategories = [category];
        const checkbox = document.querySelector(`input[data-filter="category"][value="${category}"]`);
        if (checkbox) checkbox.checked = true;
    }

    if (params.get('maxPrice')) {
        state.maxPrice = parseInt(params.get('maxPrice'));
        document.getElementById('priceSlider').value = state.maxPrice;
        document.getElementById('maxPriceDisplay').textContent = `$${state.maxPrice}`;
    }

    if (params.get('sort')) {
        state.sortBy = params.get('sort');
        document.getElementById('sortSelect').value = state.sortBy;
    }
}

// ─── Event Listeners ──────────────────────────────────────────
function initEventListeners() {
    // Search input
    const searchInput = document.getElementById('marketplaceSearch');
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            state.searchQuery = searchInput.value.trim();
            renderProducts();
        }, 200);
    });

    // Header search focus button
    const searchFocusBtn = document.getElementById('searchFocusBtn');
    searchFocusBtn?.addEventListener('click', () => {
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => searchInput.focus(), 400);
    });

    // Filter checkboxes
    document.querySelectorAll('input[data-filter]').forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            updateFiltersFromCheckboxes();
            renderProducts();
        });
    });

    // Price slider
    const priceSlider = document.getElementById('priceSlider');
    const priceDisplay = document.getElementById('maxPriceDisplay');
    priceSlider.addEventListener('input', () => {
        state.maxPrice = parseInt(priceSlider.value);
        priceDisplay.textContent = `$${state.maxPrice}`;
        renderProducts();
    });

    // Sort select
    document.getElementById('sortSelect').addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderProducts();
    });
}

function updateFiltersFromCheckboxes() {
    state.selectedPlatforms = Array.from(
        document.querySelectorAll('input[data-filter="platform"]:checked')
    ).map(cb => cb.value);

    state.selectedCategories = Array.from(
        document.querySelectorAll('input[data-filter="category"]:checked')
    ).map(cb => cb.value);

    state.selectedConditions = Array.from(
        document.querySelectorAll('input[data-filter="condition"]:checked')
    ).map(cb => cb.value);
}

// ─── Render Products ──────────────────────────────────────────
function renderProducts() {
    let products = [...inventory];

    // Search filter
    if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        products = products.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.platform.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.tags.some(t => t.toLowerCase().includes(q))
        );
    }

    // Platform filter
    if (state.selectedPlatforms.length > 0) {
        products = products.filter(p => state.selectedPlatforms.includes(p.platform));
    }

    // Category filter
    if (state.selectedCategories.length > 0) {
        products = products.filter(p => state.selectedCategories.includes(p.category));
    }

    // Condition filter
    if (state.selectedConditions.length > 0) {
        products = products.filter(p => state.selectedConditions.includes(p.condition));
    }

    // Price filter
    products = products.filter(p => p.price <= state.maxPrice);

    // Sort
    switch (state.sortBy) {
        case 'price-low':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'name-az':
            products.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-za':
            products.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'newest':
        default:
            products.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
            break;
    }

    // Update results count
    const resultsCount = document.getElementById('resultsCount');
    resultsCount.innerHTML = `Showing <span>${products.length}</span> product${products.length !== 1 ? 's' : ''}`;

    // Render active filter tags
    renderActiveFilters();

    // Render product grid
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    if (products.length === 0) {
        grid.innerHTML = `
      <div class="no-results">
        <div class="emoji">🔍</div>
        <h3>No products found</h3>
        <p>Try adjusting your search or filters to find what you're looking for.</p>
      </div>
    `;
        return;
    }

    products.forEach((product, index) => {
        const card = createMarketplaceCard(product, index);
        grid.appendChild(card);
    });
}

// ─── Product Card for Marketplace ─────────────────────────────
function createMarketplaceCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${Math.min(index * 0.03, 0.5)}s`;
    card.style.animation = `fadeInUp 0.4s ease ${Math.min(index * 0.03, 0.5)}s both`;

    let badgeHtml = '';
    if (product.isNew) {
        badgeHtml = '<span class="product-badge badge-new">NEW</span>';
    } else if (product.featured) {
        badgeHtml = '<span class="product-badge badge-featured">★ PICK</span>';
    }

    // Emoji mapping by category
    const emojiMap = {
        'games': '🎮',
        'consoles': '🖥️',
        'accessories': '🕹️',
        'plush': '🧸',
        'collectibles': '⭐'
    };

    const emoji = emojiMap[product.category] || '🎮';

    card.innerHTML = `
    <div class="product-card-image">
      ${badgeHtml}
      <span class="placeholder-icon">${emoji}</span>
    </div>
    <div class="product-card-body">
      <div class="product-card-platform">${product.platform}</div>
      <div class="product-card-name">${highlightSearch(product.name)}</div>
      <div class="product-card-price">$${product.price.toFixed(2)}</div>
      <div class="product-card-condition">${product.condition}</div>
    </div>
  `;

    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
        showProductDetail(product);
    });

    return card;
}

// ─── Highlight search matches ─────────────────────────────────
function highlightSearch(text) {
    if (!state.searchQuery) return text;
    const regex = new RegExp(`(${state.searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<strong style="color:var(--accent-red)">$1</strong>');
}

// ─── Render Active Filters ────────────────────────────────────
function renderActiveFilters() {
    const container = document.getElementById('activeFilters');
    container.innerHTML = '';

    const filters = [];

    if (state.searchQuery) {
        filters.push({ type: 'search', label: `"${state.searchQuery}"`, value: state.searchQuery });
    }

    state.selectedPlatforms.forEach(p => {
        filters.push({ type: 'platform', label: p, value: p });
    });

    state.selectedCategories.forEach(c => {
        filters.push({ type: 'category', label: c, value: c });
    });

    state.selectedConditions.forEach(c => {
        filters.push({ type: 'condition', label: c, value: c });
    });

    if (state.maxPrice < 200) {
        filters.push({ type: 'price', label: `Under $${state.maxPrice}`, value: state.maxPrice });
    }

    if (filters.length === 0) return;

    filters.forEach(f => {
        const tag = document.createElement('span');
        tag.className = 'filter-tag';
        tag.innerHTML = `${f.label} <span class="remove">✕</span>`;
        tag.addEventListener('click', () => removeFilter(f));
        container.appendChild(tag);
    });

    if (filters.length > 1) {
        const clearBtn = document.createElement('button');
        clearBtn.className = 'clear-all-btn';
        clearBtn.textContent = 'Clear all';
        clearBtn.addEventListener('click', clearAllFilters);
        container.appendChild(clearBtn);
    }
}

function removeFilter(filter) {
    switch (filter.type) {
        case 'search':
            state.searchQuery = '';
            document.getElementById('marketplaceSearch').value = '';
            break;
        case 'platform':
            state.selectedPlatforms = state.selectedPlatforms.filter(p => p !== filter.value);
            const platformCb = document.querySelector(`input[data-filter="platform"][value="${filter.value}"]`);
            if (platformCb) platformCb.checked = false;
            break;
        case 'category':
            state.selectedCategories = state.selectedCategories.filter(c => c !== filter.value);
            const catCb = document.querySelector(`input[data-filter="category"][value="${filter.value}"]`);
            if (catCb) catCb.checked = false;
            break;
        case 'condition':
            state.selectedConditions = state.selectedConditions.filter(c => c !== filter.value);
            const condCb = document.querySelector(`input[data-filter="condition"][value="${filter.value}"]`);
            if (condCb) condCb.checked = false;
            break;
        case 'price':
            state.maxPrice = 200;
            document.getElementById('priceSlider').value = 200;
            document.getElementById('maxPriceDisplay').textContent = '$200';
            break;
    }
    renderProducts();
}

function clearAllFilters() {
    state.searchQuery = '';
    state.selectedPlatforms = [];
    state.selectedCategories = [];
    state.selectedConditions = [];
    state.maxPrice = 200;

    document.getElementById('marketplaceSearch').value = '';
    document.getElementById('priceSlider').value = 200;
    document.getElementById('maxPriceDisplay').textContent = '$200';
    document.querySelectorAll('input[data-filter]').forEach(cb => cb.checked = false);

    renderProducts();
}

// ─── Product Detail Modal ─────────────────────────────────────
function showProductDetail(product) {
    // Remove existing modal
    const existing = document.getElementById('productModal');
    if (existing) existing.remove();

    const emojiMap = {
        'games': '🎮',
        'consoles': '🖥️',
        'accessories': '🕹️',
        'plush': '🧸',
        'collectibles': '⭐'
    };

    const conditionColors = {
        'Mint': 'var(--accent-green)',
        'Excellent': 'var(--accent-blue)',
        'Good': 'var(--accent-gold)',
        'Fair': '#FF9800',
        'Acceptable': 'var(--text-muted)'
    };

    const modal = document.createElement('div');
    modal.id = 'productModal';
    modal.style.cssText = `
    position: fixed; inset: 0; z-index: 3000;
    display: flex; align-items: center; justify-content: center;
    padding: 24px;
  `;

    modal.innerHTML = `
    <div style="position:absolute;inset:0;background:rgba(0,0,0,0.7);backdrop-filter:blur(4px);" onclick="document.getElementById('productModal').remove()"></div>
    <div style="
      position:relative; max-width:520px; width:100%;
      background:var(--bg-card); border-radius:var(--radius-lg);
      border:1px solid var(--border-light); box-shadow:var(--shadow-lg);
      animation: fadeInUp 0.3s ease; overflow:hidden;
    ">
      <div style="background:var(--bg-secondary);height:200px;display:flex;align-items:center;justify-content:center;font-size:5rem;">
        ${emojiMap[product.category] || '🎮'}
      </div>
      <div style="padding:28px;">
        <div style="font-size:0.75rem;color:var(--accent-blue);font-weight:600;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px;">
          ${product.platform}
        </div>
        <h2 style="font-size:1.2rem;font-weight:700;margin-bottom:8px;">${product.name}</h2>
        <p style="color:var(--text-secondary);font-size:0.9rem;line-height:1.6;margin-bottom:16px;">${product.description}</p>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
          <span style="font-size:1.4rem;font-weight:700;color:var(--accent-green);">$${product.price.toFixed(2)}</span>
          <span style="padding:4px 10px;border-radius:20px;font-size:0.75rem;font-weight:600;background:rgba(255,255,255,0.06);color:${conditionColors[product.condition] || 'var(--text-muted)'};">
            ${product.condition}
          </span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:20px;">
          ${product.tags.map(t => `<span style="padding:4px 10px;border-radius:12px;font-size:0.72rem;background:rgba(255,255,255,0.05);color:var(--text-muted);">#${t}</span>`).join('')}
        </div>
        <div style="display:flex;gap:12px;">
          <button class="btn btn-primary" style="flex:1;" onclick="alert('Added to cart! (Demo)')">Add to Cart</button>
          <button class="btn btn-outline" onclick="document.getElementById('productModal').remove()">Close</button>
        </div>
      </div>
    </div>
  `;

    document.body.appendChild(modal);

    // Close on Escape
    const handleEsc = (e) => {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', handleEsc);
        }
    };
    document.addEventListener('keydown', handleEsc);
}

// ─── Mobile Menu ──────────────────────────────────────────────
function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');

    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
        });
    });
}
