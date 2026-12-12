
/* =========================================
   CASEKITA+ STATIC WEBSITE
   HTML + CSS + JAVASCRIPT + LOCAL STORAGE
========================================= */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const money = value =>
  'Rp' + Number(value || 0).toLocaleString('id-ID');

const imagePath = (material, model) =>
  `assets/images/${material}/${model}.webp`;

/* DATA MEREK DAN MODEL HP */

const phoneModels = {
  IP: [
    { id: 'ip1', name: 'iPhone 13 Pro Max' },
    { id: 'ip2', name: 'iPhone 14 Pro Max' },
    { id: 'ip3', name: 'iPhone 15 Pro Max' },
    { id: 'ip4', name: 'iPhone 14 Pro Max' }
  ],
  SM: [
    { id: 'sm1', name: 'Samsung Galaxy S23+' },
    { id: 'sm2', name: 'Samsung Galaxy S23' },
    { id: 'sm3', name: 'Samsung Galaxy S24' },
    { id: 'sm4', name: 'Samsung Galaxy S24+' }
  ]
};

/* DATA MATERIAL */

const materials = [
  {
    id: 'premium',
    name: 'Hardcase Premium',
    description: 'Kokoh dan premium',
    price: 85000
  },
  {
    id: 'softcase',
    name: 'Softcase Anti-Crack',
    description: 'Fleksibel dan nyaman digenggam',
    price: 65000
  },
  {
    id: 'glasscase',
    name: 'Glasscase Luxury',
    description: 'Finishing glossy dan mewah',
    price: 110000
  }
];

/* MEMBUAT KATALOG PRODUK OTOMATIS */

const seedProducts = [];

Object.entries(phoneModels).forEach(([brand, models]) => {
  models.forEach(model => {
    materials.forEach(material => {
      seedProducts.push({
        id: `${material.id}-${model.id}`,
        name: `${material.name} ${model.name}`,
        description: `${material.description} untuk ${model.name}.`,
        category: material.id,
        categoryName: material.name,
        brand,
        model: model.id,
        modelName: model.name,
        price: material.price,
        stock: 20,
        image: imagePath(material.id, model.id)
      });
    });
  });
});

/* DATA LOCAL STORAGE */

function read(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function products() {
  return read('ck_products', seedProducts);
}

function cart() {
  return read('ck_cart', []);
}

function orders() {
  return read('ck_orders', []);
}

function setCart(value) {
  save('ck_cart', value);
  updateCartCount();
}

function updateCartCount() {
  const count = cart().reduce(
    (total, item) => total + item.quantity,
    0
  );

  const element = $('#cartCount');
  if (element) element.textContent = count;
}

/* NOTIFIKASI */

function toast(message) {
  const element = $('#toast');

  element.textContent = message;
  element.classList.add('show');

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    element.classList.remove('show');
  }, 2600);
}

/* KERANJANG */

function addCart(item) {
  const currentCart = cart();
  const existing = currentCart.find(
    product => product.key === item.key
  );

  if (existing) {
    existing.quantity += item.quantity || 1;
  } else {
    currentCart.push({
      ...item,
      quantity: item.quantity || 1
    });
  }

  setCart(currentCart);
  toast('Produk berhasil ditambahkan ke keranjang.');
}

/* KOMPONEN KARTU PRODUK */

function productCard(product) {
  return `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${imagePath('premium', 'ip1')}'"
        >
        <span class="tag">${product.categoryName}</span>
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-meta">
          <span class="price">${money(product.price)}</span>
          <span class="stock">Stok ${product.stock}</span>
        </div>

        <button
          class="btn btn-dark"
          data-add-product="${product.id}"
          ${product.stock < 1 ? 'disabled' : ''}
        >
          Tambah ke Keranjang
        </button>
      </div>
    </article>
  `;
}

/* HALAMAN BERANDA */

function pageHome() {
  const featured = products().slice(0, 4);

  return `
    <section class="hero">
      <div class="container hero-inner">

        <div>
          <div class="eyebrow">
            Ekspresikan gayamu bersama CaseKita+
          </div>

          <h1>
            Casing HP yang<br>
            <em>seunik dirimu.</em>
          </h1>

          <p>
            Buat casing HP sesuai kepribadianmu.
            Pilih merek HP, desain, dan jenis casing favoritmu,
            lalu lihat hasilnya sebelum memesan.
          </p>

          <div class="hero-actions">
            <a class="btn btn-gold" href="#studio">
              Mulai Desain Sekarang ↗
            </a>

            <a class="btn btn-outline" href="#galeri">
              Lihat Galeri
            </a>
          </div>

          <div class="stars">
            ★★★★★
            <span style="color:#dce4ec;font-size:12px">
              Desain unik, kualitas terbaik!
            </span>
          </div>

          <div class="trust-row">
            <span>Desain personal</span>
            <span>Pilihan material</span>
            <span>Gaya tanpa batas</span>
          </div>
        </div>

        <div class="hero-art">
          <img src="${imagePath('premium', 'ip1')}" alt="Premium iPhone">
          <img src="${imagePath('softcase', 'ip2')}" alt="Softcase iPhone">
          <img src="${imagePath('glasscase', 'sm1')}" alt="Glasscase Samsung">
        </div>

      </div>
    </section>

    <div class="container">
      <div class="feature-strip">

        <div class="feature">
          <div class="feature-icon">✦</div>
          <div>
            <strong>Desain Personal</strong>
            <small>Sesuaikan dengan gayamu</small>
          </div>
        </div>

        <div class="feature">
          <div class="feature-icon">◇</div>
          <div>
            <strong>Material Pilihan</strong>
            <small>Opsi bahan sesuai kebutuhan</small>
          </div>
        </div>

        <div class="feature">
          <div class="feature-icon">♡</div>
          <div>
            <strong>Dibuat untukmu</strong>
            <small>Detail kecil yang berarti</small>
          </div>
        </div>

      </div>
    </div>

    <section class="section">
      <div class="container">

        <div class="section-head">
          <div>
            <div class="eyebrow">Pilihan favorit</div>
            <h2>Temukan gaya andalanmu</h2>
            <p>
              Temukan desain casing yang cocok untuk menemani
              aktivitas sehari-hari.
            </p>
          </div>

          <a class="text-link" href="#produk">
            Lihat semua produk →
          </a>
        </div>

        <div class="grid">
          ${featured.map(productCard).join('')}
        </div>

      </div>
    </section>

    <section class="section" style="background:#f0eadf">
      <div class="container split">

        <div class="split-image">
          <img src="${imagePath('premium', 'ip2')}" alt="Studio custom">
        </div>

        <div>
          <div class="eyebrow">Your idea, your case</div>

          <h2 class="page-title">
            Bukan sekadar casing. Ini gayamu.
          </h2>

          <p class="lead">
            Pilih merek dan tipe HP, tentukan material,
            pilih desain, lalu tambahkan tulisan favoritmu.
            Semua bisa kamu atur di Studio Custom.
          </p>

          <ul class="check-list">
            <li>Pilihan merek dan model HP</li>
            <li>Preview desain secara langsung</li>
            <li>Tambahkan tulisan dan warna sendiri</li>
            <li>Pilih material sesuai kebutuhan</li>
          </ul>

          <a class="btn btn-dark" href="#studio">
            Masuk Studio Custom ↗
          </a>
        </div>

      </div>
    </section>

    <section class="section">
      <div class="container">

        <div class="section-head">
          <div>
            <div class="eyebrow">Design inspiration</div>
            <h2>Galeri inspirasi</h2>
            <p>
              Mulai dari yang minimalis sampai yang berani
              tampil beda.
            </p>
          </div>

          <a class="text-link" href="#galeri">
            Jelajahi galeri →
          </a>
        </div>

        <div class="grid">
          ${products().slice(0, 4).map(product => `
            <article class="design-card">
              <div class="product-image">
                <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${imagePath('premium', 'ip3')}'"
        >
              </div>
              <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <a class="text-link" href="#studio">
                  Buat desain serupa →
                </a>
              </div>
            </article>
          `).join('')}
        </div>

      </div>
    </section>
  `;
}

/* HALAMAN PRODUK */

function pageProducts() {
  return `
    <section class="page-hero">
      <div class="container">
        <div>
          <div class="eyebrow">Koleksi CaseKita+</div>
          <h1 class="page-title">Semua Produk</h1>
          <p class="lead">
            Pilih casing favoritmu dan tambahkan ke keranjang.
          </p>
        </div>

        <span class="eyebrow">
          ${products().length} produk tersedia
        </span>
      </div>
    </section>

    <section class="section">
      <div class="container">

        <div class="filter-row" id="productFilters">
          <button class="filter-btn active" data-filter="all">
            Semua
          </button>

          ${materials.map(material => `
            <button
              class="filter-btn"
              data-filter="${material.id}"
            >
              ${material.name}
            </button>
          `).join('')}
        </div>

        <div class="grid" id="productGrid">
          ${products().map(productCard).join('')}
        </div>

      </div>
    </section>
  `;
}

/* HALAMAN GALERI */

function pageGallery() {
  return `
    <section class="page-hero">
      <div class="container">
        <div>
          <div class="eyebrow">Cari inspirasi desain</div>
          <h1 class="page-title">Galeri Desain</h1>
          <p class="lead">
            Temukan inspirasi, lalu kreasikan versimu sendiri
            di Studio Custom.
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">

        <div class="filter-row" id="galleryFilters">
          <button class="filter-btn active" data-filter="all">
            Semua
          </button>

          ${materials.map(material => `
            <button
              class="filter-btn"
              data-filter="${material.id}"
            >
              ${material.name}
            </button>
          `).join('')}
        </div>

        <div class="grid" id="galleryGrid">
          ${products().map(product => `
            <article
              class="design-card gallery-card"
              data-category="${product.category}"
            >
              <div class="product-image">
                <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${imagePath('premium', 'ip4')}'"
        >
              </div>

              <div class="product-info">
                <span class="eyebrow">${product.categoryName}</span>
                <h3>${product.name}</h3>
                <p>${product.description}</p>

                <div class="product-meta">
                  <span class="price">
                    Mulai ${money(product.price)}
                  </span>
                </div>

                <a
                  class="btn btn-dark"
                  href="#studio"
                  data-preset-brand="${product.brand}"
                  data-preset-model="${product.model}"
                  data-preset-material="${product.category}"
                >
                  Gunakan desain ini
                </a>
              </div>
            </article>
          `).join('')}
        </div>

      </div>
    </section>
  `;
}

/* HALAMAN STUDIO CUSTOM */

function pageStudio() {
  return `
    <section class="page-hero">
      <div class="container">
        <div>
          <div class="eyebrow">Make it yours</div>
          <h1 class="page-title">Studio Custom</h1>
          <p class="lead">
            Rancang casing sesuai gaya dan tipe HP-mu.
            Preview akan berubah mengikuti pilihanmu.
          </p>
        </div>

        <span class="status">LIVE DESIGN PREVIEW</span>
      </div>
    </section>

    <section class="section">
      <div class="container studio-layout">

        <div class="panel studio-controls">

          <div>
            <h3>01. Pilih perangkat</h3>

            <div class="field">
              <label>Merek HP</label>

              <div class="choice-row" id="brandChoices">
                <button
                  type="button"
                  class="choice active"
                  data-brand="IP"
                >
                  iPhone
                </button>

                <button
                  type="button"
                  class="choice"
                  data-brand="SM"
                >
                  Samsung
                </button>
              </div>
            </div>

            <div class="field" style="margin-top:15px">
              <label for="phoneModel">Tipe HP</label>
              <select id="phoneModel"></select>
            </div>
          </div>

          <div>
            <h3>02. Pilih material</h3>

            <div id="materialChoices">
              ${materials.map((material, index) => `
                <div
                  class="material-option ${index === 0 ? 'active' : ''}"
                  data-material="${material.id}"
                >
                  <span>
                    <strong>${material.name}</strong><br>
                    <small class="muted">
                      ${material.description}
                    </small>
                  </span>

                  <b>${money(material.price)}</b>
                </div>
              `).join('')}
            </div>
          </div>

          <div>
            <h3>03. Personalisasi tulisan</h3>

            <div class="form-grid">

              <div class="field full">
                <label for="customText">
                  Tulisan pada casing (maks. 25 karakter)
                </label>
                <input
                  id="customText"
                  maxlength="25"
                  placeholder="Contoh: Yorenta"
                >
              </div>

              <div class="field">
                <label for="customFont">Gaya tulisan</label>
                <select id="customFont">
                  <option value="Georgia">Classic</option>
                  <option value="Arial">Modern</option>
                  <option value="cursive">Handwritten</option>
                </select>
              </div>

              <div class="field">
                <label for="customColor">Warna tulisan</label>
                <input
                  id="customColor"
                  type="color"
                  value="#172334"
                  style="height:42px;padding:4px"
                >
              </div>

            </div>
          </div>

          <button class="btn btn-light" id="resetStudio">
            Reset desain
          </button>

        </div>

        <div class="panel preview-panel">
          <h3>Live Preview</h3>

          <div class="preview-stage">
            <div class="case-mock" id="caseMock">

              <img id="previewImage" src="${imagePath('premium', 'ip1')}" alt="Preview casing">

            </div>
          </div>

          <div style="text-align:center;margin:15px 0">
            <strong id="previewDesignName" style="color:var(--navy)">
              Hardcase Premium
            </strong>

            <div class="small muted" id="previewPhone">
              iPhone 11
            </div>
          </div>

          <div class="summary-box">
            <div class="summary-line">
              <span>Merek dan tipe HP</span>
              <strong id="sumPhone">iPhone 11</strong>
            </div>

            <div class="summary-line">
              <span>Material</span>
              <strong id="sumMaterial">Hardcase Premium</strong>
            </div>

            <div class="summary-line">
              <span>Tulisan</span>
              <strong id="sumText">Tidak ada</strong>
            </div>

            <div class="summary-line total">
              <span>Harga</span>
              <strong id="sumPrice">Rp85.000</strong>
            </div>
          </div>

          <button
            class="btn btn-gold btn-block"
            id="addCustom"
            style="margin-top:15px"
          >
            Tambah desain ke keranjang
          </button>

          <p class="small muted" style="line-height:1.7">
            Preview merupakan simulasi tampilan desain.
            Hasil produksi dapat memiliki sedikit perbedaan warna.
          </p>
        </div>

      </div>
    </section>
  `;
}

/* HALAMAN KERANJANG */

function pageCart() {
  const items = cart();

  if (!items.length) {
    return `
      <section class="section">
        <div class="container empty">
          <div class="empty-icon">🛍️</div>
          <h2>Keranjangmu masih kosong</h2>
          <p>
            Yuk, temukan casing yang paling cocok dengan gayamu.
          </p>
          <a class="btn btn-dark" href="#produk">
            Mulai Belanja
          </a>
        </div>
      </section>
    `;
  }

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return `
    <section class="page-hero">
      <div class="container">
        <div>
          <div class="eyebrow">Your selection</div>
          <h1 class="page-title">Keranjang Belanja</h1>
          <p class="lead">
            Periksa kembali pilihanmu sebelum melanjutkan.
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container cart-layout">

        <div class="panel">
          <h3>Item pilihan (${items.length})</h3>

          ${items.map((item, index) => `
            <div class="cart-item">

              <img src="${item.image}" alt="${item.name}">

              <div>
                <h3>${item.name}</h3>
                <p>${item.details || item.categoryName || 'CaseKita+'}</p>

                <strong class="price">
                  ${money(item.price)}
                </strong>

                <div class="qty-control">
                  <button data-qty="${index}" data-delta="-1">−</button>
                  <strong>${item.quantity}</strong>
                  <button data-qty="${index}" data-delta="1">+</button>
                </div>

                <button class="remove" data-remove="${index}">
                  Hapus item
                </button>
              </div>

              <strong class="cart-price">
                ${money(item.price * item.quantity)}
              </strong>

            </div>
          `).join('')}
        </div>

        <aside class="summary-card">
          <h3>Ringkasan Pesanan</h3>

          <div class="summary-line">
            <span>Subtotal</span>
            <strong>${money(subtotal)}</strong>
          </div>

          <div class="summary-line">
            <span>Pengiriman</span>
            <strong>Dihitung saat checkout</strong>
          </div>

          <div class="summary-line total">
            <span>Total sementara</span>
            <strong>${money(subtotal)}</strong>
          </div>

          <a class="btn btn-gold btn-block" href="#checkout">
            Lanjut ke Checkout
          </a>

          <a
            class="text-link"
            href="#produk"
            style="display:block;text-align:center;margin-top:16px"
          >
            ← Lanjut belanja
          </a>
        </aside>

      </div>
    </section>
  `;
}

/* HALAMAN CHECKOUT */

function pageCheckout() {
  const items = cart();

  if (!items.length) return pageCart();

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return `
    <section class="page-hero">
      <div class="container">
        <div>
          <div class="eyebrow">Almost yours</div>
          <h1 class="page-title">Checkout</h1>
          <p class="lead">
            Lengkapi data penerima dan pilih metode pengiriman.
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <form id="checkoutForm" class="container checkout-layout">

        <div class="panel">
          <h3>Informasi Penerima</h3>

          <div class="form-grid">
            <div class="field">
              <label>Nama lengkap *</label>
              <input name="name" required maxlength="100" placeholder="Nama penerima">
            </div>

            <div class="field">
              <label>Nomor WhatsApp *</label>
              <input name="phone" required maxlength="20" placeholder="08xxxxxxxxxx">
            </div>

            <div class="field full">
              <label>Email *</label>
              <input name="email" type="email" required placeholder="nama@email.com">
            </div>

            <div class="field full">
              <label>Alamat lengkap *</label>
              <textarea name="address" rows="3" required placeholder="Jalan, nomor rumah, kecamatan, kota"></textarea>
            </div>
          </div>

          <h3 style="margin-top:28px">Metode Pengiriman</h3>

          <label class="radio-card">
            <input type="radio" name="shipping" value="regular" checked>
            <strong>Regular — Rp15.000</strong>
            <small>Estimasi 2–5 hari kerja (simulasi).</small>
          </label>

          <label class="radio-card">
            <input type="radio" name="shipping" value="express">
            <strong>Express — Rp25.000</strong>
            <small>Estimasi 1–2 hari kerja (simulasi).</small>
          </label>

          <label class="radio-card">
            <input type="radio" name="shipping" value="pickup">
            <strong>Ambil di tempat — Gratis</strong>
            <small>Koordinasi pengambilan dengan penjual.</small>
          </label>

          <h3 style="margin-top:28px">Metode Pembayaran</h3>

          <label class="radio-card">
            <input type="radio" name="payment" value="transfer" checked>
            <strong>Transfer Bank (manual)</strong>
            <small>Pesanan menunggu konfirmasi pembayaran.</small>
          </label>

          <label class="radio-card">
            <input type="radio" name="payment" value="cod">
            <strong>Bayar saat diterima (COD)</strong>
            <small>Simulasi pilihan pembayaran saat barang diterima.</small>
          </label>

          <div class="notice" style="margin-top:15px">
            Mode website statis: checkout hanya menyimpan pesanan
            di browser ini. Tidak ada transaksi pembayaran otomatis,
            notifikasi server, atau verifikasi transfer.
          </div>
        </div>

        <aside class="summary-card">
          <h3>Ringkasan Pesanan</h3>

          ${items.map(item => `
            <div class="summary-line">
              <span>${item.name} × ${item.quantity}</span>
              <strong>${money(item.price * item.quantity)}</strong>
            </div>
          `).join('')}

          <div class="summary-line">
            <span>Subtotal</span>
            <strong>${money(subtotal)}</strong>
          </div>

          <div class="summary-line">
            <span>Pengiriman</span>
            <strong id="shippingCost">${money(15000)}</strong>
          </div>

          <div class="summary-line total">
            <span>Total</span>
            <strong id="checkoutTotal">${money(subtotal + 15000)}</strong>
          </div>

          <button class="btn btn-gold btn-block" type="submit">
            Buat Pesanan
          </button>

          <p class="small muted" style="text-align:center;line-height:1.6">
            Data pesanan disimpan di localStorage browser ini.
          </p>
        </aside>

      </form>
    </section>
  `;
}

/* RIWAYAT PESANAN */

function orderCard(order) {
  return `
    <article class="order-card">
      <div class="order-head">
        <div>
          <span class="eyebrow">${order.number}</span>
          <h3 style="margin:6px 0;color:var(--navy)">
            ${new Date(order.createdAt).toLocaleString('id-ID')}
          </h3>
        </div>

        <span class="status">${order.status}</span>
      </div>

      <p class="small muted">
        ${order.customer.name} · ${order.items.length} item ·
        ${order.payment === 'cod' ? 'COD' : 'Transfer Bank'}
      </p>

      <div class="summary-line total">
        <span>Total pesanan</span>
        <strong>${money(order.total)}</strong>
      </div>
    </article>
  `;
}

function pageOrders() {
  const list = orders();

  return `
    <section class="page-hero">
      <div class="container">
        <div>
          <div class="eyebrow">Your activity</div>
          <h1 class="page-title">Riwayat Pesanan</h1>
          <p class="lead">
            Pesanan yang dibuat dari browser/perangkat ini.
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">

        ${list.length
          ? list.slice().reverse().map(orderCard).join('')
          : `
            <div class="empty">
              <div class="empty-icon">📦</div>
              <h2>Belum ada pesanan</h2>
              <p>Pesanan yang kamu buat akan muncul di sini.</p>
              <a class="btn btn-dark" href="#produk">Belanja sekarang</a>
            </div>
          `
        }

      </div>
    </section>
  `;
}

/* PANEL ADMIN LOKAL */

function pageAdmin() {
  const list = orders();
  const total = list.reduce((sum, order) => sum + order.total, 0);

  return `
    <section class="page-hero">
      <div class="container">
        <div>
          <div class="eyebrow">Local demo dashboard</div>
          <h1 class="page-title">Panel Pesanan</h1>
          <p class="lead">
            Panel ini hanya membaca pesanan yang tersimpan
            pada browser/perangkat ini.
          </p>
        </div>

        <span class="status">LOCAL ONLY</span>
      </div>
    </section>

    <section class="section">
      <div class="container">

        <div class="feature-strip" style="margin-bottom:25px">

          <div class="feature">
            <div>
              <small>Total pesanan lokal</small>
              <strong style="font-size:22px">${list.length}</strong>
            </div>
          </div>

          <div class="feature">
            <div>
              <small>Nilai pesanan lokal</small>
              <strong style="font-size:22px">${money(total)}</strong>
            </div>
          </div>

          <div class="feature">
            <div>
              <small>Jumlah produk katalog</small>
              <strong style="font-size:22px">${products().length}</strong>
            </div>
          </div>

        </div>

        <div class="notice">
          Peringatan: ini bukan dashboard admin online.
          Pelanggan lain tidak dapat mengirim pesanan ke panel ini
          karena localStorage tidak dibagikan antar browser.
        </div>

        <div class="admin-toolbar" style="margin:25px 0 12px">
          <h2 class="page-title" style="font-size:28px">
            Daftar pesanan
          </h2>

          <button class="btn btn-light" id="exportOrders">
            Ekspor JSON
          </button>
        </div>

        ${list.length
          ? list.slice().reverse().map(order => `
              <article class="order-card">
                <div class="order-head">
                  <div>
                    <span class="eyebrow">${order.number}</span>
                    <h3 style="margin:6px 0;color:var(--navy)">
                      ${order.customer.name}
                    </h3>
                  </div>

                  <span class="status">${order.status}</span>
                </div>

                <p class="small">
                  ${order.customer.phone} · ${order.customer.email}
                </p>

                <p class="small muted">
                  ${order.customer.address}
                </p>

                ${order.items.map(item => `
                  <div class="summary-line">
                    <span>${item.name} × ${item.quantity}</span>
                    <strong>${money(item.price * item.quantity)}</strong>
                  </div>
                `).join('')}

                <div class="summary-line total">
                  <span>Total</span>
                  <strong>${money(order.total)}</strong>
                </div>

                <div class="choice-row">
                  <button class="btn btn-light"
                    data-status="${order.id}"
                    data-value="Menunggu pembayaran">
                    Menunggu pembayaran
                  </button>

                  <button class="btn btn-light"
                    data-status="${order.id}"
                    data-value="Diproses">
                    Diproses
                  </button>

                  <button class="btn btn-light"
                    data-status="${order.id}"
                    data-value="Selesai">
                    Selesai
                  </button>
                </div>
              </article>
            `).join('')
          : `
            <div class="empty">
              <h2>Belum ada pesanan lokal</h2>
            </div>
          `
        }

        <button class="btn btn-light" id="clearLocalData" style="margin-top:18px">
          Hapus semua data lokal
        </button>

      </div>
    </section>
  `;
}

/* HALAMAN SUKSES */

function pageSuccess() {
  const id = sessionStorage.getItem('ck_last_order');
  const order = orders().find(item => item.id === id);

  if (!order) return pageOrders();

  return `
    <section class="section">
      <div class="container">
        <div class="panel success-card">

          <div class="success-icon">✓</div>
          <div class="eyebrow">Order created</div>

          <h1 class="page-title">
            Pesanan berhasil dibuat!
          </h1>

          <p class="lead" style="margin:0 auto 20px">
            Nomor pesanan <strong>${order.number}</strong>.
            Detailnya tersimpan di browser ini.
          </p>

          <div class="summary-card"
            style="max-width:480px;margin:0 auto 20px;text-align:left;position:static">

            <div class="summary-line">
              <span>Nama</span>
              <strong>${order.customer.name}</strong>
            </div>

            <div class="summary-line">
              <span>Metode bayar</span>
              <strong>${order.payment === 'cod' ? 'COD' : 'Transfer Bank'}</strong>
            </div>

            <div class="summary-line total">
              <span>Total</span>
              <strong>${money(order.total)}</strong>
            </div>

          </div>

          <div class="notice" style="max-width:480px;margin:0 auto 20px;text-align:left">
            ${order.payment === 'transfer'
              ? 'Silakan koordinasikan pembayaran transfer secara manual dengan penjual. Status pembayaran belum diverifikasi.'
              : 'Pembayaran COD dipilih. Konfirmasi pengiriman dilakukan secara manual.'
            }
          </div>

          <a class="btn btn-dark" href="#pesanan">
            Lihat Riwayat Pesanan
          </a>

          <a class="btn btn-light" href="#home">
            Kembali ke Beranda
          </a>

        </div>
      </div>
    </section>
  `;
}

/* NAVIGASI DAN RENDER HALAMAN */

function render() {
  const route = location.hash.replace('#', '').split('?')[0] || 'home';

  const pages = {
    home: pageHome,
    produk: pageProducts,
    galeri: pageGallery,
    studio: pageStudio,
    keranjang: pageCart,
    checkout: pageCheckout,
    pesanan: pageOrders,
    admin: pageAdmin,
    sukses: pageSuccess
  };

  $('#app').innerHTML = (pages[route] || pageHome)();

  $$('[data-nav]').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === route);
  });

  $('#mainNav').classList.remove('open');

  bindPage(route);

  window.scrollTo(0, 0);
  updateCartCount();
}

/* STUDIO CUSTOM */

let studioState = {
  brand: 'IP',
  model: 'ip1',
  material: 'premium'
};

function initStudio() {
  const brandChoices = $('#brandChoices');
  const modelSelect = $('#phoneModel');
  const materialChoices = $('#materialChoices');

  const customText = $('#customText');
  const customColor = $('#customColor');
  const customFont = $('#customFont');

  function getModel() {
    return phoneModels[studioState.brand].find(
      model => model.id === studioState.model
    );
  }

  function getMaterial() {
    return materials.find(
      material => material.id === studioState.material
    );
  }

  function updatePreview() {
    const model = getModel();
    const material = getMaterial();

    const image = imagePath(
      studioState.material,
      studioState.model
    );

    $('#previewImage').src = image;
    $('#previewPhone').textContent = model.name;
    $('#previewDesignName').textContent = material.name;

    $('#previewText').textContent = customText.value;
    $('#previewText').style.color = customColor.value;
    $('#previewText').style.fontFamily = customFont.value;

    $('#sumPhone').textContent = model.name;
    $('#sumMaterial').textContent = material.name;
    $('#sumText').textContent = customText.value || 'Tidak ada';
    $('#sumPrice').textContent = money(material.price);

    $$('.choice', brandChoices).forEach(button => {
      button.classList.toggle(
        'active',
        button.dataset.brand === studioState.brand
      );
    });

    $$('.material-option', materialChoices).forEach(option => {
      option.classList.toggle(
        'active',
        option.dataset.material === studioState.material
      );
    });

    $('#caseMock').style.borderRadius =
      studioState.material === 'softcase' ? '40px' : '24px';

    $('#caseMock').style.borderColor =
      studioState.material === 'glasscase' ? '#d6ad60' : '#e9e5da';
  }

  function renderModels() {
    modelSelect.innerHTML = phoneModels[studioState.brand]
      .map(model => `
        <option value="${model.id}">
          ${model.name}
        </option>
      `)
      .join('');

    modelSelect.value = studioState.model;
    updatePreview();
  }

  brandChoices.addEventListener('click', event => {
    const button = event.target.closest('[data-brand]');
    if (!button) return;

    studioState.brand = button.dataset.brand;
    studioState.model = phoneModels[studioState.brand][0].id;

    renderModels();
  });

  modelSelect.addEventListener('change', () => {
    studioState.model = modelSelect.value;
    updatePreview();
  });

  materialChoices.addEventListener('click', event => {
    const option = event.target.closest('[data-material]');
    if (!option) return;

    studioState.material = option.dataset.material;
    updatePreview();
  });

  [customText, customColor, customFont].forEach(input => {
    input.addEventListener('input', updatePreview);
    input.addEventListener('change', updatePreview);
  });

  $('#resetStudio').addEventListener('click', () => {
    studioState = {
      brand: 'IP',
      model: 'ip1',
      material: 'premium'
    };

    customText.value = '';
    customColor.value = '#172334';
    customFont.value = 'Georgia';

    renderModels();
    toast('Desain berhasil direset.');
  });

  $('#addCustom').addEventListener('click', () => {
    const model = getModel();
    const material = getMaterial();
    const text = customText.value.trim();

    addCart({
      key: `custom-${Date.now()}`,
      name: `${material.name} ${model.name}`,
      price: material.price,
      image: imagePath(studioState.material, studioState.model),
      category: studioState.material,
      categoryName: material.name,
      details: `${model.name} · ${material.name}${text ? ' · Tulisan: ' + text : ''}`,
      quantity: 1,
      custom: {
        brand: studioState.brand,
        model: studioState.model,
        material: studioState.material,
        text,
        textColor: customColor.value,
        font: customFont.value
      }
    });

    location.hash = 'keranjang';
  });

  renderModels();
}

/* EVENT SETIAP HALAMAN */

function bindPage(route) {

  /* TAMBAH PRODUK */
  $$('[data-add-product]').forEach(button => {
    button.addEventListener('click', () => {
      const product = products().find(
        item => item.id === button.dataset.addProduct
      );

      if (!product || product.stock < 1) {
        return toast('Stok produk habis.');
      }

      const quantityInCart = cart()
        .filter(item => item.productId === product.id)
        .reduce((sum, item) => sum + item.quantity, 0);

      if (quantityInCart >= product.stock) {
        return toast('Jumlah melebihi stok tersedia.');
      }

      addCart({
        key: 'product-' + product.id,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        categoryName: product.categoryName,
        details: product.modelName + ' · ' + product.categoryName,
        quantity: 1
      });
    });
  });

  /* FILTER PRODUK */
  if (route === 'produk') {
    $$('#productFilters .filter-btn').forEach(button => {
      button.addEventListener('click', () => {
        $$('#productFilters .filter-btn').forEach(item => {
          item.classList.remove('active');
        });

        button.classList.add('active');

        const category = button.dataset.filter;

        $('#productGrid').innerHTML = products()
          .filter(product =>
            category === 'all' || product.category === category
          )
          .map(productCard)
          .join('');

        bindPage('produk');
      });
    });
  }

  /* FILTER GALERI */
  if (route === 'galeri') {
    $$('#galleryFilters .filter-btn').forEach(button => {
      button.addEventListener('click', () => {
        $$('#galleryFilters .filter-btn').forEach(item => {
          item.classList.remove('active');
        });

        button.classList.add('active');

        const category = button.dataset.filter;

        $$('#galleryGrid .gallery-card').forEach(card => {
          card.classList.toggle(
            'hidden',
            category !== 'all' && card.dataset.category !== category
          );
        });
      });
    });
  }

  /* PILIH DESAIN DARI GALERI */
  if (route === 'galeri') {
    $$('[data-preset-brand]').forEach(link => {
      link.addEventListener('click', () => {
        studioState.brand = link.dataset.presetBrand;
        studioState.model = link.dataset.presetModel;
        studioState.material = link.dataset.presetMaterial;

        save('ck_studio_preset', studioState);
      });
    });
  }

  /* KERANJANG */
  if (route === 'keranjang') {
    $$('[data-qty]').forEach(button => {
      button.addEventListener('click', () => {
        const items = cart();
        const index = Number(button.dataset.qty);

        items[index].quantity = Math.max(
          1,
          items[index].quantity + Number(button.dataset.delta)
        );

        setCart(items);
        render();
      });
    });

    $$('[data-remove]').forEach(button => {
      button.addEventListener('click', () => {
        const items = cart();
        items.splice(Number(button.dataset.remove), 1);

        setCart(items);
        render();
        toast('Item dihapus.');
      });
    });
  }

  /* STUDIO */
  if (route === 'studio') {
    const preset = read('ck_studio_preset', null);

    if (preset) {
      studioState = preset;
      localStorage.removeItem('ck_studio_preset');
    }

    initStudio();
  }

  /* CHECKOUT */
  if (route === 'checkout') {
    const form = $('#checkoutForm');

    const subtotal = cart().reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    $$('[name=shipping]').forEach(radio => {
      radio.addEventListener('change', () => {
        const cost =
          radio.value === 'regular' ? 15000 :
          radio.value === 'express' ? 25000 : 0;

        $('#shippingCost').textContent = money(cost);
        $('#checkoutTotal').textContent = money(subtotal + cost);
      });
    });

    form.addEventListener('submit', event => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const items = cart();

      const shipping = data.get('shipping');

      const shippingCost =
        shipping === 'regular' ? 15000 :
        shipping === 'express' ? 25000 : 0;

      const order = {
        id: crypto.randomUUID
          ? crypto.randomUUID()
          : String(Date.now()),

        number: 'CK-' + Date.now().toString().slice(-9),
        createdAt: new Date().toISOString(),

        customer: {
          name: data.get('name'),
          phone: data.get('phone'),
          email: data.get('email'),
          address: data.get('address')
        },

        shipping,
        payment: data.get('payment'),
        items,

        total: items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ) + shippingCost,

        status: data.get('payment') === 'cod'
          ? 'Menunggu diproses'
          : 'Menunggu pembayaran'
      };

      const allOrders = orders();
      allOrders.push(order);
      save('ck_orders', allOrders);

      const stock = products();

      items.forEach(item => {
        if (!item.productId) return;

        const product = stock.find(
          product => product.id === item.productId
        );

        if (product) {
          product.stock = Math.max(
            0,
            product.stock - item.quantity
          );
        }
      });

      save('ck_products', stock);
      setCart([]);

      sessionStorage.setItem('ck_last_order', order.id);
      location.hash = 'sukses';
    });
  }

  /* ADMIN */
  if (route === 'admin') {
    $$('#app [data-status]').forEach(button => {
      button.addEventListener('click', () => {
        const allOrders = orders();

        const order = allOrders.find(
          item => item.id === button.dataset.status
        );

        if (!order) return;

        order.status = button.dataset.value;

        save('ck_orders', allOrders);
        render();
        toast('Status pesanan diperbarui.');
      });
    });

    $('#exportOrders')?.addEventListener('click', () => {
      download(
        'casekita-pesanan.json',
        JSON.stringify(orders(), null, 2),
        'application/json'
      );
    });

    $('#clearLocalData')?.addEventListener('click', () => {
      if (!confirm('Hapus semua pesanan, keranjang, dan stok lokal?')) {
        return;
      }

      localStorage.removeItem('ck_orders');
      localStorage.removeItem('ck_cart');
      localStorage.removeItem('ck_products');

      render();
      toast('Data lokal dihapus.');
    });
  }
}

/* DOWNLOAD JSON PESANAN */

function download(filename, content, type) {
  const link = document.createElement('a');

  const url = URL.createObjectURL(
    new Blob([content], { type })
  );

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

/* MENU MOBILE */

$('#menuToggle').addEventListener('click', () => {
  $('#mainNav').classList.toggle('open');
});

/* NAVIGASI */

window.addEventListener('hashchange', render);

/* INISIALISASI */

if (!localStorage.getItem('ck_products')) {
  save('ck_products', seedProducts);
}

render();
