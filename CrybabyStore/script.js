const artwork = {
  hoodieBlack: '<svg viewBox="0 0 200 200" width="165" height="165"><path d="M68 38 C82 26, 118 26, 132 38 L168 62 L154 115 L140 106 L140 172 L60 172 L60 106 L46 115 L32 62 Z" fill="#141418" stroke="#363644" stroke-width="2.5"/><path d="M78 36 Q100 56 122 36" fill="none" stroke="#ff5ca8" stroke-width="2.5"/><rect x="74" y="126" width="52" height="32" rx="6" fill="#1b1b22" stroke="#2d2d38"/><text x="100" y="88" text-anchor="middle" fill="#ff3b5c" font-size="13" font-weight="900" letter-spacing="1.5">HELLBOY</text><text x="100" y="102" text-anchor="middle" fill="#888" font-size="7" letter-spacing="2">LIL PEEP</text></svg>',
  longsleeveWhite: '<svg viewBox="0 0 200 200" width="165" height="165"><path d="M70 36 Q100 48 130 36 L172 64 L158 138 L142 134 L140 86 L140 172 L60 172 L60 86 L58 134 L42 138 L28 64 Z" fill="#ececf2" stroke="#b8b8c8" stroke-width="2"/><text x="100" y="88" text-anchor="middle" fill="#141418" font-size="13" font-weight="900" letter-spacing="1.5">CRYBABY</text><path d="M84 102 Q100 94 116 102 Q100 112 84 102 Z" fill="none" stroke="#ff5ca8" stroke-width="2"/></svg>',
  hoodiePinkBlack: '<svg viewBox="0 0 200 200" width="165" height="165"><path d="M68 38 C82 26, 100 26, 100 26 L100 172 L60 172 L60 106 L46 115 L32 62 Z" fill="#ff5ca8"/><path d="M100 26 C100 26, 118 26, 132 38 L168 62 L154 115 L140 106 L140 172 L100 172 Z" fill="#141418"/><path d="M68 38 C82 26, 118 26, 132 38 L168 62 L154 115 L140 106 L140 172 L60 172 L60 106 L46 115 L32 62 Z" fill="none" stroke="#363644" stroke-width="2"/><text x="100" y="92" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900" letter-spacing="1">COWYS</text></svg>',
  tshirtStar: '<svg viewBox="0 0 200 200" width="165" height="165"><path d="M70 38 Q100 50 130 38 L166 58 L152 94 L138 86 L138 170 L62 170 L62 86 L48 94 L34 58 Z" fill="#1e1e26" stroke="#3c3c4c" stroke-width="2"/><polygon points="100,66 105,80 120,80 108,89 112,103 100,94 88,103 92,89 80,80 95,80" fill="none" stroke="#ff5ca8" stroke-width="2"/><text x="100" y="120" text-anchor="middle" fill="#e2e2ec" font-size="9" font-weight="700" letter-spacing="1.5">STAR SHOPPING</text></svg>',
  beanieRose: '<svg viewBox="0 0 200 200" width="160" height="160"><path d="M52 125 C52 68, 148 68, 148 125 Z" fill="#16161d" stroke="#383846" stroke-width="2.5"/><rect x="46" y="118" width="108" height="32" rx="10" fill="#1e1e28" stroke="#383846" stroke-width="2.5"/><circle cx="100" cy="134" r="8" fill="#ff3b5c"/><path d="M100 142 L100 148" stroke="#4cd964" stroke-width="2.5"/></svg>',
  chainSilver: '<svg viewBox="0 0 200 200" width="160" height="160"><path d="M62 35 Q100 135 138 35" fill="none" stroke="#cfd2dc" stroke-width="4" stroke-dasharray="6 3"/><rect x="76" y="102" width="48" height="24" rx="6" fill="#23232e" stroke="#cfd2dc" stroke-width="2.5"/><text x="100" y="118" text-anchor="middle" fill="#ff5ca8" font-size="10" font-weight="900" letter-spacing="1">PEEP</text></svg>'
};

const products = [
  { id: 1, title: 'Худи Hellboy Black Edition', collection: 'Hellboy (2016)', category: 'hoodie', price: 6900, svg: artwork.hoodieBlack, bg: 'linear-gradient(135deg, #2b121d, #181820)', desc: 'Плотное худи оверсайз из 100% хлопка (420 г/м²) с вышивкой Hellboy.' },
  { id: 2, title: 'Лонгслив Crybaby Dove', collection: 'Crybaby (2016)', category: 'tshirt', price: 4200, svg: artwork.longsleeveWhite, bg: 'linear-gradient(135deg, #2b1d2e, #181820)', desc: 'Белоснежный лонгслив свободного кроя с фирменным голубем Crybaby.' },
  { id: 3, title: 'Худи COWYS Pink & Black', collection: "Come Over When You're Sober", category: 'hoodie', price: 7400, svg: artwork.hoodiePinkBlack, bg: 'linear-gradient(135deg, #3b182c, #181820)', desc: 'Лимитированное двухцветное худи в розово-чёрной гамме.' },
  { id: 4, title: 'Футболка Star Shopping', collection: 'Singles Archive', category: 'tshirt', price: 3500, svg: artwork.tshirtStar, bg: 'linear-gradient(135deg, #1d2236, #181820)', desc: 'Чёрная варёная футболка оверсайз из плотного хлопка.' },
  { id: 5, title: 'Шапка-бини Lil Peep Rose', collection: 'Accessories', category: 'accessory', price: 2100, svg: artwork.beanieRose, bg: 'linear-gradient(135deg, #2e1620, #181820)', desc: 'Тёплая вязаная шапка-бини с вышивкой розы.' },
  { id: 6, title: 'Подвеска Crybaby Silver', collection: 'Accessories', category: 'accessory', price: 2900, svg: artwork.chainSilver, bg: 'linear-gradient(135deg, #23232e, #181820)', desc: 'Цепочка с кулоном из нержавеющей ювелирной стали 316L.' }
];

let currentCategory = 'all';
let searchQuery = '';
let sortMode = 'default';
let favorites = [];
let cart = [];
let selectedSize = 'L';

const grid = document.getElementById('productsGrid');
const checkoutBtn = document.getElementById('checkoutBtn');

function renderProducts() {
  let list = products.filter(p => {
    const matchCat = currentCategory === 'all' || p.category === currentCategory;
    const matchSearch = p.title.toLowerCase().includes(searchQuery) || p.collection.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (sortMode === 'asc') list.sort((a, b) => a.price - b.price);
  if (sortMode === 'desc') list.sort((a, b) => b.price - a.price);

  grid.innerHTML = list.map(p =>
    '<div class="card">' +
      '<div class="card-cover" style="background:' + p.bg + '">' +
        p.svg +
        '<button class="fav-toggle ' + (favorites.includes(p.id) ? 'active' : '') + '" onclick="toggleFav(' + p.id + ')">♥</button>' +
      '</div>' +
      '<div class="card-body">' +
        '<div class="card-collection">' + p.collection + '</div>' +
        '<div class="card-title">' + p.title + '</div>' +
        '<div class="card-bottom">' +
          '<span class="price">' + p.price.toLocaleString('ru-RU') + ' ₽</span>' +
          '<button class="select-btn" onclick="openProductModal(' + p.id + ')">Выбрать</button>' +
        '</div>' +
      '</div>' +
    '</div>'
  ).join('');
}

function toggleFav(id) {
  favorites = favorites.includes(id) ? favorites.filter(i => i !== id) : favorites.concat(id);
  document.getElementById('favCount').textContent = favorites.length;
  renderProducts();
}

function openProductModal(id) {
  const p = products.find(item => item.id === id);
  selectedSize = 'L';
  const sizesHtml = ['S', 'M', 'L', 'XL'].map(s =>
    '<button class="size-btn ' + (s === 'L' ? 'selected' : '') + '" onclick="selectSize(this, \'' + s + '\')">' + s + '</button>'
  ).join('');

  document.getElementById('modalBody').innerHTML =
    '<div class="modal-preview" style="background:' + p.bg + '">' + p.svg + '</div>' +
    '<div class="card-collection">' + p.collection + '</div>' +
    '<h2 style="margin-bottom:8px;">' + p.title + '</h2>' +
    '<p style="color:#a8a8b8;font-size:14px;margin-bottom:14px;">' + p.desc + '</p>' +
    '<div class="price" style="margin-bottom:12px;">' + p.price.toLocaleString('ru-RU') + ' ₽</div>' +
    '<div style="font-size:13px;color:#ccc;">Выберите размер:</div>' +
    '<div class="sizes">' + sizesHtml + '</div>' +
    '<button class="primary-btn" style="width:100%;" onclick="addToCart(' + p.id + ')">Добавить в корзину</button>';

  document.getElementById('productModal').classList.add('open');
}

function selectSize(btn, size) {
  selectedSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function addToCart(id) {
  const p = products.find(item => item.id === id);
  cart.push({ title: p.title, price: p.price, size: selectedSize });
  updateCartUI();
  document.getElementById('productModal').classList.remove('open');
}

function updateCartUI() {
  document.getElementById('cartCount').textContent = cart.length;
  checkoutBtn.style.display = 'inline-block';
  const cartItems = document.getElementById('cartItems');

  if (cart.length === 0) {
    cartItems.innerHTML = '<p style="color:#888;">Корзина пока пуста</p>';
    document.getElementById('cartTotal').textContent = '0 ₽';
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart.map((item, idx) => {
    total += item.price;
    return '<div class="cart-item">' +
      '<div><strong>' + item.title + '</strong><div style="font-size:12px;color:#aaa;">Размер: ' + item.size + '</div></div>' +
      '<div><span style="margin-right:10px;">' + item.price.toLocaleString('ru-RU') + ' ₽</span>' +
      '<button onclick="removeFromCart(' + idx + ')" style="background:none;border:none;color:#ff5ca8;cursor:pointer;">✕</button></div>' +
    '</div>';
  }).join('');
  document.getElementById('cartTotal').textContent = total.toLocaleString('ru-RU') + ' ₽';
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

document.getElementById('categoryFilters').addEventListener('click', e => {
  if (!e.target.classList.contains('filter-btn')) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  currentCategory = e.target.dataset.category;
  renderProducts();
});

document.getElementById('searchInput').addEventListener('input', e => {
  searchQuery = e.target.value.toLowerCase();
  renderProducts();
});

document.getElementById('sortSelect').addEventListener('change', e => {
  sortMode = e.target.value;
  renderProducts();
});

document.getElementById('closeProductModal').onclick = () => {
  document.getElementById('productModal').classList.remove('open');
};

document.getElementById('cartBtn').onclick = () => {
  updateCartUI();
  document.getElementById('cartModal').classList.add('open');
};

document.getElementById('closeCartModal').onclick = () => {
  document.getElementById('cartModal').classList.remove('open');
};

checkoutBtn.onclick = () => {
  if (cart.length === 0) {
    document.getElementById('cartItems').innerHTML = '<p style="color:#ff5ca8;font-weight:600;">Сначала добавьте хотя бы одну вещь в корзину!</p>';
    return;
  }

  const totalSum = document.getElementById('cartTotal').textContent;
  checkoutBtn.style.display = 'none';
  const inp = 'padding:10px;border-radius:8px;border:1px solid #2e2e3a;background:#0d0d10;color:#fff;';

  document.getElementById('cartItems').innerHTML =
    '<form id="orderForm" style="display:flex;flex-direction:column;gap:10px;margin-top:8px;">' +
      '<input type="text" required placeholder="Ваше имя" style="' + inp + '">' +
      '<input type="tel" required placeholder="Телефон (+7 ...)" style="' + inp + '">' +
      '<input type="text" required placeholder="Город и адрес доставки" style="' + inp + '">' +
      '<button type="submit" class="primary-btn" style="width:100%;margin-top:6px;">Подтвердить заказ (' + totalSum + ')</button>' +
    '</form>';

  document.getElementById('orderForm').onsubmit = e => {
    e.preventDefault();
    cart = [];
    document.getElementById('cartCount').textContent = '0';
    document.getElementById('cartTotal').textContent = '0 ₽';
    document.getElementById('cartItems').innerHTML =
      '<div style="text-align:center;padding:20px 0;">' +
        '<div style="font-size:42px;margin-bottom:8px;">🕊️</div>' +
        '<h3 style="color:#ff5ca8;margin-bottom:6px;">Заказ успешно оформлен!</h3>' +
        '<p style="color:#a8a8b8;font-size:14px;">Спасибо за покупку в Crybaby Store. Мы скоро свяжемся с вами.</p>' +
      '</div>';
  };
};

renderProducts();
