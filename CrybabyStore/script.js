const products = [
  {
    id: 1,
    title: 'Худи Hellboy Black Edition',
    collection: 'Hellboy (2016)',
    category: 'hoodie',
    price: 6900,
    emoji: '🖤',
    bg: 'linear-gradient(135deg, #2b121d, #181820)',
    desc: 'Плотное худи оверсайз из 100% хлопка (420 г/м²) с вышивкой Hellboy на груди и принтом на спине.'
  },
  {
    id: 2,
    title: 'Лонгслив Crybaby Dove',
    collection: 'Crybaby (2016)',
    category: 'tshirt',
    price: 4200,
    emoji: '🕊️',
    bg: 'linear-gradient(135deg, #2b1d2e, #181820)',
    desc: 'Белоснежный или графитовый лонгслив с фирменным контурным голубем Crybaby.'
  },
  {
    id: 3,
    title: 'Худи COWYS Pink & Black',
    collection: "Come Over When You're Sober",
    category: 'hoodie',
    price: 7400,
    emoji: '🩷',
    bg: 'linear-gradient(135deg, #3b182c, #181820)',
    desc: 'Двухцветное худи в культовой розово-чёрной гамме с металлическими люверсами.'
  },
  {
    id: 4,
    title: 'Футболка Star Shopping',
    collection: 'Singles Archive',
    category: 'tshirt',
    price: 3500,
    emoji: '✨',
    bg: 'linear-gradient(135deg, #1d2236, #181820)',
    desc: 'Винтажная варёная футболка свободного кроя с неоновым принтом.'
  },
  {
    id: 5,
    title: 'Шапка-бини Lil Peep Rose',
    collection: 'Accessories',
    category: 'accessory',
    price: 2100,
    emoji: '🥀',
    bg: 'linear-gradient(135deg, #2e1620, #181820)',
    desc: 'Тёплая вязаная шапка с минималистичной вышивкой розы.'
  },
  {
    id: 6,
    title: 'Подвеска Crybaby Silver',
    collection: 'Accessories',
    category: 'accessory',
    price: 2900,
    emoji: '⛓️',
    bg: 'linear-gradient(135deg, #23232e, #181820)',
    desc: 'Цепочка с кулоном из нержавеющей ювелирной стали 316L.'
  }
];

let currentCategory = 'all';
let searchQuery = '';
let sortMode = 'default';
let favorites = [];
let cart = [];
let selectedSize = null;

const grid = document.getElementById('productsGrid');

function renderProducts() {
  let list = products.filter(p => {
    const matchCat = currentCategory === 'all' || p.category === currentCategory;
    const matchSearch = p.title.toLowerCase().includes(searchQuery) || p.collection.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (sortMode === 'asc') list.sort((a, b) => a.price - b.price);
  if (sortMode === 'desc') list.sort((a, b) => b.price - a.price);

  grid.innerHTML = list.map(p => `
    <div class="card">
      <div class="card-cover" style="background: ${p.bg}">
        <span>${p.emoji}</span>
        <button class="fav-toggle ${favorites.includes(p.id) ? 'active' : ''}" onclick="toggleFav(${p.id})">♥</button>
      </div>
      <div class="card-body">
        <div class="card-collection">${p.collection}</div>
        <div class="card-title">${p.title}</div>
        <div class="card-bottom">
          <span class="price">${p.price.toLocaleString('ru-RU')} ₽</span>
          <button class="select-btn" onclick="openProductModal(${p.id})">Выбрать</button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleFav(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }
  document.getElementById('favCount').textContent = favorites.length;
  renderProducts();
}

function openProductModal(id) {
  const product = products.find(p => p.id === id);
  selectedSize = 'L';
  const modalBody = document.getElementById('modalBody');
  modalBody.innerHTML = `
    <div style="font-size: 56px; text-align: center; margin-bottom: 12px;">${product.emoji}</div>
    <div class="card-collection">${product.collection}</div>
    <h2 style="margin-bottom: 8px;">${product.title}</h2>
    <p style="color: #a8a8b8; font-size: 14px; margin-bottom: 14px;">${product.desc}</p>
    <div class="price" style="margin-bottom: 12px;">${product.price.toLocaleString('ru-RU')} ₽</div>
    <div style="font-size: 13px; color: #ccc;">Выберите размер:</div>
    <div class="sizes">
      ${['S', 'M', 'L', 'XL'].map(size => `
        <button class="size-btn ${size === 'L' ? 'selected' : ''}" onclick="selectSize(this, '${size}')">${size}</button>
      `).join('')}
    </div>
    <button class="primary-btn" style="width: 100%;" onclick="addToCart(${product.id})">Добавить в корзину</button>
  `;
  document.getElementById('productModal').classList.add('open');
}

function selectSize(btn, size) {
  selectedSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push({ ...product, size: selectedSize });
  updateCartUI();
  document.getElementById('productModal').classList.remove('open');
}

function updateCartUI() {
  document.getElementById('cartCount').textContent = cart.length;
  const cartItems = document.getElementById('cartItems');
  if (cart.length === 0) {
    cartItems.innerHTML = '<p style="color: #888;">Корзина пока пуста</p>';
    document.getElementById('cartTotal').textContent = '0 ₽';
    return;
  }
  let total = 0;
  cartItems.innerHTML = cart.map((item, idx) => {
    total += item.price;
    return `
      <div class="cart-item">
        <div>
          <strong>${item.title}</strong>
          <div style="font-size: 12px; color: #aaa;">Размер: ${item.size}</div>
        </div>
        <div>
          <span style="margin-right: 10px;">${item.price.toLocaleString('ru-RU')} ₽</span>
          <button onclick="removeFromCart(${idx})" style="background:none;border:none;color:#ff5ca8;cursor:pointer;">✕</button>
        </div>
      </div>
    `;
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

document.getElementById('closeProductModal').onclick = () => document.getElementById('productModal').classList.remove('open');
document.getElementById('cartBtn').onclick = () => {
  updateCartUI();
  document.getElementById('cartModal').classList.add('open');
};
document.getElementById('closeCartModal').onclick = () => document.getElementById('cartModal').classList.remove('open');

document.getElementById('checkoutBtn').onclick = () => {
  if (cart.length === 0) return alert('Добавьте хотя бы одну вещь в корзину!');
  alert('Спасибо за заказ в Crybaby Store! Менеджер свяжется с вами для подтверждения.');
  cart = [];
  updateCartUI();
  document.getElementById('cartModal').classList.remove('open');
};

renderProducts();
