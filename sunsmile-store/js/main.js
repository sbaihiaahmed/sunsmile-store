/* ===== SUNSMILE STORE - Main JavaScript ===== */

document.addEventListener('DOMContentLoaded', () => {

  // ========== MOBILE MENU ==========
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      navLinks?.classList.remove('open');
    });
  });

  // ========== HEADER SCROLL EFFECT ==========
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // ========== SCROLL TO TOP ==========
  const scrollBtn = document.querySelector('.scroll-top');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('show', window.scrollY > 400);
    });
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ========== SEARCH OVERLAY ==========
  const searchBtn = document.querySelector('[data-search]');
  const searchOverlay = document.querySelector('.search-overlay');
  const searchInput = document.querySelector('.search-input');
  const searchResults = document.querySelector('.search-results');

  if (searchBtn && searchOverlay) {
    searchBtn.addEventListener('click', () => {
      searchOverlay.classList.add('active');
      setTimeout(() => searchInput?.focus(), 100);
    });

    searchOverlay.querySelector('.close-search')?.addEventListener('click', () => {
      searchOverlay.classList.remove('active');
    });

    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) searchOverlay.classList.remove('active');
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        if (query.length < 2) {
          searchResults.innerHTML = '';
          return;
        }
        const results = StoreData.searchProducts(query);
        if (results.length === 0) {
          searchResults.innerHTML = '<p style="text-align:center;color:var(--gray-400);">لا توجد نتائج</p>';
          return;
        }
        searchResults.innerHTML = results.slice(0, 8).map(p => `
          <a href="product-detail.html?id=${p.id}" class="search-result-item" onclick="searchOverlay.classList.remove('active')">
            <img src="${p.images[0]}" alt="${p.name}" onerror="this.src='images/placeholders/placeholder.svg'">
            <div class="result-info">
              <h4>${p.name}</h4>
              <span>${p.price} د.م.</span>
            </div>
          </a>
        `).join('');
      });
    }
  }

  // ========== FADE IN ON SCROLL ==========
  const fadeElements = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(el => observer.observe(el));

  // ========== TOAST NOTIFICATION ==========
  window.showToast = function(message, submessage = '') {
    const toast = document.querySelector('.toast');
    if (!toast) {
      const t = document.createElement('div');
      t.className = 'toast';
      t.innerHTML = `
        <div class="toast-icon">✓</div>
        <div class="toast-text">
          <strong>${message}</strong>
          <span>${submessage}</span>
        </div>
      `;
      document.body.appendChild(t);
      setTimeout(() => {
        t.classList.add('show');
        setTimeout(() => {
          t.classList.remove('show');
          setTimeout(() => t.remove(), 400);
        }, 2500);
      }, 100);
      return;
    }
    toast.querySelector('.toast-text strong').textContent = message;
    toast.querySelector('.toast-text span').textContent = submessage;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  };

  // ========== RENDER PRODUCT CARDS ==========
  window.renderProducts = function(products, containerId = 'products-grid') {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (products.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:60px 20px;">
          <i style="font-size:3rem;color:var(--gray-300);margin-bottom:20px;display:block;">🔍</i>
          <h3 style="color:var(--gray-500);">لا توجد منتجات</h3>
          <p style="color:var(--gray-400);">جرب تغيير معايير البحث</p>
        </div>
      `;
      return;
    }

    container.innerHTML = products.map(p => {
      const isPromo = p.category === 'promotions' && p.oldPrice > 0;
      const discount = isPromo ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
      return `
        <div class="product-card fade-in">
          <a href="product-detail.html?id=${p.id}">
            <div class="card-image">
              <img src="${p.images[0]}" alt="${p.name}" loading="lazy" onerror="this.src='images/placeholders/placeholder.svg'">
              ${isPromo ? `<span class="card-badge">-${discount}%</span>` : `<span class="card-badge new">جديد</span>`}
              <div class="card-actions">
                <button onclick="event.preventDefault(); addToCart('${p.id}')" title="أضف للسلة">
                  🛒
                </button>
                <button onclick="event.preventDefault(); window.location='product-detail.html?id=${p.id}'" title="عرض التفاصيل">
                  👁️
                </button>
              </div>
            </div>
          </a>
          <div class="card-body">
            <div class="card-category">${isPromo ? 'تخفيضات' : 'وصل حديثاً'}</div>
            <a href="product-detail.html?id=${p.id}"><h3 class="card-title">${p.name}</h3></a>
            <div class="card-price">
              <span class="current">${p.price} د.م.</span>
              ${isPromo ? `<span class="old">${p.oldPrice} د.م.</span><span class="discount">-${discount}%</span>` : ''}
            </div>
            <button class="add-to-cart-btn" onclick="addToCart('${p.id}')">
              🛒 أضف للسلة
            </button>
          </div>
        </div>
      `;
    }).join('');
  };

  // ========== ADD TO CART ==========
  window.addToCart = function(productId, quantity = 1, size = null, color = null) {
    const success = StoreData.addToCart(productId, quantity, size, color);
    if (success) {
      showToast('تمت الإضافة للسلة', 'تم إضافة المنتج إلى سلة التسوق');
    }
  };

  // ========== RENDER CATEGORY TABS ==========
  window.renderCategoryTabs = function(containerId, activeCategory = 'all') {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = `
      <button class="category-tab ${activeCategory === 'all' ? 'active' : ''}" data-cat="all">الكل</button>
      <button class="category-tab ${activeCategory === 'promotions' ? 'active' : ''}" data-cat="promotions">التخفيضات</button>
      <button class="category-tab ${activeCategory === 'new' ? 'active' : ''}" data-cat="new">وصل حديثاً</button>
    `;
  };

  // ========== PRODUCT DETAIL PAGE ==========
  if (window.location.pathname.includes('product-detail.html')) {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    if (productId) {
      const product = StoreData.getProduct(productId);
      if (product) {
        renderProductDetail(product);
      } else {
        document.querySelector('.product-detail').innerHTML = '<div class="container" style="text-align:center;padding:100px 0;"><h2>المنتج غير موجود</h2><a href="products.html" class="btn btn-primary" style="margin-top:20px;">عودة للمنتجات</a></div>';
      }
    }
  }

  function renderProductDetail(product) {
    const isPromo = product.category === 'promotions' && product.oldPrice > 0;
    const discount = isPromo ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

    // Breadcrumb
    const breadcrumb = document.querySelector('.breadcrumb');
    if (breadcrumb) {
      breadcrumb.innerHTML = `
        <a href="index.html">الرئيسية</a>
        <span>/</span>
        <a href="products.html">المنتجات</a>
        <span>/</span>
        <span class="current">${product.name}</span>
      `;
    }

    // Page content
    const mainImage = document.querySelector('.main-image img');
    const thumbnailContainer = document.querySelector('.thumbnail-list');
    const infoContainer = document.querySelector('.product-info-detail');

    if (mainImage) {
      mainImage.src = product.images[0];
      mainImage.onerror = function() { this.src = 'images/placeholders/placeholder.svg'; };
    }

    if (thumbnailContainer) {
      thumbnailContainer.innerHTML = product.images.map((img, i) => `
        <img src="${img}" alt="${product.name}" class="${i === 0 ? 'active' : ''}"
             onerror="this.src='images/placeholders/placeholder.svg'"
             onclick="changeMainImage(this, '${img}')">
      `).join('');
    }

    if (infoContainer) {
      infoContainer.innerHTML = `
        <h1>${product.name}</h1>
        <div class="detail-price">
          <span>${product.price} د.م.</span>
          ${isPromo ? `<span class="old">${product.oldPrice} د.م.</span><span class="discount-badge">-${discount}%</span>` : ''}
        </div>
        <p class="description">${product.description}</p>

        <div class="option-group">
          <label>المقاس:</label>
          <div class="sizes-grid">
            ${product.sizes.map(s => `<button class="size-btn" onclick="selectOption(this, 'size')">${s}</button>`).join('')}
          </div>
        </div>

        <div class="option-group">
          <label>اللون:</label>
          <div class="colors-grid">
            ${product.colors.map(c => `
              <button class="color-btn" style="background:${c}" onclick="selectOption(this, 'color')" title="${getColorName(c)}">
                <span class="color-tooltip">${getColorName(c)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="quantity-selector">
          <label style="font-weight:700;">الكمية:</label>
          <button onclick="changeQty(-1)">-</button>
          <input type="number" id="qty-input" value="1" min="1" max="99" readonly>
          <button onclick="changeQty(1)">+</button>
        </div>

        <div class="product-actions">
          <button class="btn btn-primary" onclick="detailAddToCart('${product.id}')">
            🛒 أضف للسلة
          </button>
          <button class="btn btn-secondary" onclick="detailBuyNow('${product.id}')">
            💳 اشتري الآن
          </button>
        </div>
      `;
    }

    // Page header
    document.querySelector('.page-header h1').textContent = product.name;
    document.title = `${product.name} - Sunsmile`;
  }

  window.changeMainImage = function(el, src) {
    document.querySelector('.main-image img').src = src;
    document.querySelectorAll('.thumbnail-list img').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
  };

  window.selectOption = function(el, type) {
    const parent = el.parentElement;
    parent.querySelectorAll('.size-btn, .color-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
  };

  window.changeQty = function(delta) {
    const input = document.getElementById('qty-input');
    if (input) {
      let val = parseInt(input.value) || 1;
      val = Math.max(1, Math.min(99, val + delta));
      input.value = val;
    }
  };

  window.detailAddToCart = function(productId) {
    const size = document.querySelector('.sizes-grid .active')?.textContent || null;
    const colorBtn = document.querySelector('.colors-grid .active');
    const color = colorBtn ? colorBtn.style.backgroundColor : null;
    const qty = parseInt(document.getElementById('qty-input')?.value || 1);
    addToCart(productId, qty, size, color);
  };

  window.detailBuyNow = function(productId) {
    detailAddToCart(productId);
    setTimeout(() => { window.location.href = 'cart.html'; }, 300);
  };

  function getColorName(hex) {
    const colors = {
      '#E91E63': 'وردي', '#FF69B4': 'وردي فاتح', '#FFB6C1': 'وردي ناعم', '#FCE4EC': 'وردي فاتح جداً',
      '#1E3A8A': 'أزرق ملكي', '#4169E1': 'أزرق', '#000080': 'أزرق داكن', '#00BFFF': 'أزرق سماوي', '#00CED1': 'تركواز',
      '#FFFFFF': 'أبيض', '#FFFAF0': 'أبيض عاجي', '#000000': 'أسود', '#808080': 'رمادي', '#C0C0C0': 'فضي',
      '#FFD700': 'ذهبي', '#FF0000': 'أحمر', '#800020': 'بوردو', '#FF4500': 'برتقالي',
      '#800080': 'بنفسجي', '#006400': 'أخضر غامق', '#008000': 'أخضر', '#FB923C': 'خوخي', '#10B981': 'أخضر نعناعي'
    };
    return colors[hex.toUpperCase()] || 'لون';
  }

  // ========== PRODUCTS PAGE ==========
  if (window.location.pathname.includes('products.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const cat = urlParams.get('category') || 'all';

    renderCategoryTabs('category-tabs', cat);

    document.getElementById('category-tabs')?.addEventListener('click', (e) => {
      const tab = e.target.closest('.category-tab');
      if (tab) {
        const cat = tab.dataset.cat;
        document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        applyFilters();
      }
    });

    setupFilters();
    applyFilters();
  }

  function setupFilters() {
    const filterBtn = document.querySelector('.filter-reset-btn');
    if (filterBtn) {
      filterBtn.addEventListener('click', () => {
        document.querySelectorAll('.filter-group select').forEach(s => s.value = '');
        applyFilters();
      });
    }

    document.querySelectorAll('.filter-group select').forEach(sel => {
      sel.addEventListener('change', applyFilters);
    });

    // Price range
    const priceRange = document.querySelector('.price-range');
    if (priceRange) {
      priceRange.addEventListener('input', (e) => {
        document.querySelector('.price-range-values .max').textContent = `${e.target.value} د.م.`;
        applyFilters();
      });
    }
  }

  window.applyFilters = function() {
    const activeTab = document.querySelector('.category-tab.active');
    const category = activeTab ? activeTab.dataset.cat : 'all';
    const size = document.getElementById('filter-size')?.value || '';
    const color = document.getElementById('filter-color')?.value || '';
    const maxPrice = parseInt(document.querySelector('.price-range')?.value || 2000);

    const filtered = StoreData.filterProducts({
      category: category === 'all' ? null : category,
      size: size || null,
      color: color || null,
      maxPrice: maxPrice
    });

    renderProducts(filtered, 'products-grid');
  };

  // ========== HOME PAGE ==========
  if (window.location.pathname === '/' || window.location.pathname.includes('index.html') || window.location.pathname === window.location.pathname.endsWith('/')) {
    // Render promotions
    const promos = StoreData.getProducts('promotions').slice(0, 4);
    renderProducts(promos, 'promotions-grid');

    // Render new arrivals
    const news = StoreData.getProducts('new').slice(0, 8);
    renderProducts(news, 'new-arrivals-grid');
  }

  // ========== CART PAGE ==========
  if (window.location.pathname.includes('cart.html')) {
    renderCartPage();
  }

  function renderCartPage() {
    const cartContainer = document.querySelector('.cart-items');
    const summaryContainer = document.querySelector('.cart-summary');
    const emptyCart = document.querySelector('.cart-empty');

    if (StoreData.cart.length === 0) {
      emptyCart.style.display = 'block';
      cartContainer.style.display = 'none';
      summaryContainer.style.display = 'none';
      return;
    }

    emptyCart.style.display = 'none';
    cartContainer.style.display = 'flex';
    summaryContainer.style.display = 'block';

    cartContainer.innerHTML = StoreData.cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='images/placeholders/placeholder.svg'">
        <div class="item-info">
          <h4>${item.name}</h4>
          ${item.size ? `<p>المقاس: ${item.size}</p>` : ''}
          ${item.color ? `<p>اللون: <span style="display:inline-block;width:15px;height:15px;border-radius:50%;background:${item.color};vertical-align:middle;border:1px solid #ddd;"></span></p>` : ''}
        </div>
        <div class="item-quantity">
          <button onclick="updateCartItem('${item.id}', ${item.quantity - 1})">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateCartItem('${item.id}', ${item.quantity + 1})">+</button>
        </div>
        <div class="item-price">${(item.price * item.quantity)} د.م.</div>
        <button class="remove-item" onclick="removeCartItem('${item.id}')">✕</button>
      </div>
    `).join('');

    const total = StoreData.getCartTotal();
    summaryContainer.querySelector('.summary-row.total span:last-child').textContent = `${total} د.م.`;
  }

  window.updateCartItem = function(id, qty) {
    StoreData.updateCartQuantity(id, qty);
    renderCartPage();
  };

  window.removeCartItem = function(id) {
    StoreData.removeFromCart(id);
    renderCartPage();
  };

  window.checkout = function() {
    if (StoreData.cart.length === 0) return;
    const order = StoreData.placeOrder({
      customerName: 'عميل جديد',
      customerPhone: 'غير محدد'
    });
    showToast('تم تأكيد الطلب', `رقم الطلب: ${order.id}`);
    renderCartPage();
  };

  // ========== CART COUNT ==========
  StoreData.updateCartCount();

  // ========== COLOR SWATCH RENDER ==========
  // For filter dropdown
  const colorFilter = document.getElementById('filter-color');
  if (colorFilter) {
    const colorOptions = [
      { value: '', label: 'الكل' },
      { value: '#E91E63', label: 'وردي' },
      { value: '#FF69B4', label: 'وردي فاتح' },
      { value: '#1E3A8A', label: 'أزرق ملكي' },
      { value: '#FFFFFF', label: 'أبيض' },
      { value: '#000000', label: 'أسود' },
      { value: '#FFD700', label: 'ذهبي' },
      { value: '#800020', label: 'بوردو' },
      { value: '#FF0000', label: 'أحمر' }
    ];
    colorOptions.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.value;
      opt.textContent = c.label;
      colorFilter.appendChild(opt);
    });
  }

  // Size filter
  const sizeFilter = document.getElementById('filter-size');
  if (sizeFilter) {
    ['XS','S','M','L','XL','2XL'].forEach(s => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = s;
      sizeFilter.appendChild(opt);
    });
  }

  // ========== CONTACT FORM ==========
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('تم إرسال رسالتك', 'سنتواصل معك قريباً');
      contactForm.reset();
    });
  }

  // ========== NEWSLETTER ==========
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('تم الاشتراك', 'شكراً لاشتراكك في النشرة البريدية');
      newsletterForm.reset();
    });
  }

});

// ========== ADMIN LOGIN ==========
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'Sunsmile2024@'
};

function adminLogin(event) {
  event.preventDefault();
  const username = document.getElementById('username')?.value;
  const password = document.getElementById('password')?.value;
  const error = document.querySelector('.admin-login-error');

  if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    localStorage.setItem('sunsmile_admin', 'true');
    window.location.href = 'dashboard.html';
  } else {
    if (error) {
      error.style.display = 'block';
      error.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة';
    }
  }
  return false;
}

function checkAdminAuth() {
  if (localStorage.getItem('sunsmile_admin') !== 'true') {
    window.location.href = 'index.html';
  }
}

function adminLogout() {
  localStorage.removeItem('sunsmile_admin');
  window.location.href = 'index.html';
}
