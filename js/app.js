// ═══════════════════════════════════════════════════════════════
// RetroJakesOnline - Homepage Logic
// Handles carousel, categories, featured product, search, animations
// ═══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    initNewItemsCarousel();
    initCategoryGrid();
    initFeaturedProduct();
    initSearchModal();
    initMobileMenu();
    initScrollAnimations();
});

// ─── New Items Carousel ───────────────────────────────────────
function initNewItemsCarousel() {
    const track = document.getElementById('newItemsTrack');
    if (!track) return;

    const newItems = getNewProducts().sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));

    newItems.forEach(product => {
        track.appendChild(createProductCard(product));
    });

    // Carousel navigation
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const scrollAmount = 240;

    prevBtn?.addEventListener('click', () => {
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn?.addEventListener('click', () => {
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
}

// ─── Category Grid ────────────────────────────────────────────
function initCategoryGrid() {
    const grid = document.getElementById('categoryGrid');
    if (!grid) return;

    const categories = [
        { name: 'New Stuff', icon: '🆕', count: getNewProducts().length, link: 'marketplace.html?sort=newest' },
        { name: 'Pokémon Plush', icon: '🧸', count: getProductsByCategory('plush').length, link: 'marketplace.html?category=plush' },
        { name: 'Games under $10', icon: '💰', count: getProductsUnderPrice(10).filter(p => p.category === 'games').length, link: 'marketplace.html?maxPrice=10&category=games' },
        { name: 'All Consoles', icon: '🎮', count: getProductsByCategory('consoles').length, link: 'marketplace.html?category=consoles' },
        { name: 'Blind Boxes', icon: '📦', count: 0, link: 'marketplace.html?search=blind+box' },
        { name: 'Controllers', icon: '🕹️', count: inventory.filter(p => p.tags.includes('controller')).length, link: 'marketplace.html?search=controller' },
        { name: 'Collectibles', icon: '⭐', count: getProductsByCategory('collectibles').length, link: 'marketplace.html?category=collectibles' },
    ];

    categories.forEach(cat => {
        const card = document.createElement('a');
        card.href = cat.link;
        card.className = 'category-card';
        card.innerHTML = `
      <div class="category-card-icon">${cat.icon}</div>
      <div class="category-card-name">${cat.name}</div>
      <div class="category-card-count">${cat.count} products</div>
    `;
        grid.appendChild(card);
    });
}

// ─── Featured Product ─────────────────────────────────────────
function initFeaturedProduct() {
    const container = document.getElementById('featuredCard');
    if (!container) return;

    // Pick the newest product with isNew flag
    const featured = getNewProducts()
        .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))[0];

    if (!featured) return;

    container.innerHTML = `
    <div class="featured-image">
      <div class="product-badge badge-new">NEW</div>
      <div style="width:100%;height:100%;background:var(--bg-secondary);display:flex;align-items:center;justify-content:center;">
        <span style="font-size:5rem;">🎮</span>
      </div>
    </div>
    <div class="featured-info">
      <h2>This Just In!</h2>
      <p class="description">Here at Retro Jake's we are always getting new inventory. From games to consoles, accessories and memorabilia, we have it all!</p>
      <p class="latest-label">Check out what we just got:</p>
      <p class="product-name">${featured.name} - ${featured.platform}</p>
      <p class="price">$${featured.price.toFixed(2)}</p>
      <a href="marketplace.html?search=${encodeURIComponent(featured.name)}" class="btn btn-dark">Shop Now</a>
    </div>
  `;
}

// ─── Product Card Creator ─────────────────────────────────────
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    let badgeHtml = '';
    if (product.isNew) {
        badgeHtml = '<span class="product-badge badge-new">NEW</span>';
    } else if (product.featured) {
        badgeHtml = '<span class="product-badge badge-featured">★ PICK</span>';
    }

    card.innerHTML = `
    <div class="product-card-image">
      ${badgeHtml}
      <span class="placeholder-icon">🎮</span>
    </div>
    <div class="product-card-body">
      <div class="product-card-platform">${product.platform}</div>
      <div class="product-card-name">${product.name}</div>
      <div class="product-card-price">$${product.price.toFixed(2)}</div>
      <div class="product-card-condition">${product.condition}</div>
    </div>
  `;

    card.addEventListener('click', () => {
        window.location.href = `marketplace.html?search=${encodeURIComponent(product.name)}`;
    });

    card.style.cursor = 'pointer';
    return card;
}

// ─── Search Modal ─────────────────────────────────────────────
function initSearchModal() {
    const searchBtn = document.getElementById('searchBtn');
    const modal = document.getElementById('searchModal');
    const backdrop = document.getElementById('searchBackdrop');
    const input = document.getElementById('searchInput');
    const results = document.getElementById('searchResults');

    if (!searchBtn || !modal) return;

    searchBtn.addEventListener('click', () => {
        modal.classList.add('active');
        input.focus();
    });

    backdrop.addEventListener('click', () => {
        modal.classList.remove('active');
        input.value = '';
        results.innerHTML = '';
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            input.value = '';
            results.innerHTML = '';
        }
    });

    input.addEventListener('input', () => {
        const query = input.value.trim();
        if (query.length < 2) {
            results.innerHTML = '';
            return;
        }

        const matches = searchProducts(query).slice(0, 8);

        if (matches.length === 0) {
            results.innerHTML = `
        <div class="search-result-item">
          <span class="result-icon">🔍</span>
          <div class="result-info">
            <div class="result-name">No results found</div>
            <div class="result-platform">Try a different search term</div>
          </div>
        </div>
      `;
            return;
        }

        results.innerHTML = matches.map(p => `
      <div class="search-result-item" onclick="window.location.href='marketplace.html?search=${encodeURIComponent(p.name)}'">
        <span class="result-icon">🎮</span>
        <div class="result-info">
          <div class="result-name">${highlightMatch(p.name, query)}</div>
          <div class="result-platform">${p.platform} · ${p.condition}</div>
        </div>
        <span class="result-price">$${p.price.toFixed(2)}</span>
      </div>
    `).join('');
    });
}

function highlightMatch(text, query) {
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<strong style="color:var(--accent-red)">$1</strong>');
}

// ─── Mobile Menu ──────────────────────────────────────────────
function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');

    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    // Close on nav link click
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
        });
    });
}

// ─── Scroll Animations ───────────────────────────────────────
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}
