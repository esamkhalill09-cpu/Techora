// All product images are local files inside the project's images/ folder.
const products = [
  {id:1,name:"Pulse Ultra Smartwatch",category:"Watches",price:199,rate:4.9,reviews:124,badge:"New",image:"images/watch-1.svg",description:"A modern smartwatch with smart notifications and fitness tracking."},
  {id:2,name:"Pulse Active Band",category:"Watches",price:149,rate:4.7,reviews:500,badge:"",image:"images/watch-2.svg",description:"A stylish smart band for everyday activities."},
  {id:3,name:"Pulse Sport Edition",category:"Watches",price:129,rate:4.6,reviews:140,badge:"",image:"images/watch-3.svg",description:"A sporty smartwatch with a clean and minimal design."},
  {id:4,name:"Aura Minimal Watch",category:"Watches",price:119,rate:4.5,reviews:320,badge:"New",image:"images/watch-4.svg",description:"A minimal watch designed for a timeless everyday look."},
  {id:5,name:"Pulse Rugged",category:"Watches",price:169,rate:4.8,reviews:760,badge:"",image:"images/watch-5.svg",description:"A durable smartwatch designed for active lifestyles."},
  {id:6,name:"Studio Pro Headphones",category:"Audio",price:89,rate:4.7,reviews:210,badge:"",image:"images/headphones-1.svg",description:"Comfortable headphones with immersive sound."},
  {id:7,name:"Silence ANC Max",category:"Audio",price:249,rate:4.9,reviews:120,badge:"Hot",image:"images/headphones-2.svg",description:"Premium headphones with active noise cancellation."},
  {id:8,name:"Aero Max Wireless",category:"Audio",price:279,rate:4.8,reviews:170,badge:"",image:"images/headphones-3.svg",description:"Wireless headphones with a comfortable fit."},
  {id:9,name:"Nordic On-Ear",category:"Audio",price:59,rate:4.5,reviews:130,badge:"",image:"images/headphones-4.svg",description:"Lightweight on-ear headphones for daily use."},
  {id:10,name:"Buds Air Pro",category:"Audio",price:129,rate:4.8,reviews:210,badge:"Hot",image:"images/earbuds-1.svg",description:"Compact wireless earbuds with clear sound."},
  {id:11,name:"Buds Duo",category:"Audio",price:99,rate:4.6,reviews:300,badge:"",image:"images/earbuds-2.svg",description:"Wireless earbuds for music and everyday calls."},
  {id:12,name:"Buds Neon",category:"Audio",price:59,rate:4.4,reviews:80,badge:"Sale",image:"images/earbuds-3.svg",description:"Stylish earbuds with a compact charging case."},
  {id:13,name:"Boom Portable Speaker",category:"Audio",price:79,rate:4.7,reviews:450,badge:"Hot",image:"images/speaker-1.svg",description:"Portable speaker with powerful sound."},
  {id:14,name:"Home Hub Speaker",category:"Audio",price:69,rate:4.5,reviews:110,badge:"",image:"images/speaker-2.svg",description:"A modern speaker for your home."},
  {id:15,name:"Nova Ultra 5G",category:"Phones",price:899,rate:4.8,reviews:1100,badge:"New",image:"images/phone-1.svg",description:"A premium smartphone with a modern design."},
  {id:16,name:"Nova X Smartphone",category:"Phones",price:699,rate:4.7,reviews:560,badge:"",image:"images/phone-2.svg",description:"A powerful smartphone for everyday use."},
  {id:17,name:"Nova Lite",category:"Phones",price:399,rate:4.5,reviews:900,badge:"",image:"images/phone-3.svg",description:"A lightweight smartphone with a beautiful display."},
  {id:18,name:"Snap Instant Camera",category:"Cameras",price:99,rate:4.6,reviews:720,badge:"",image:"images/camera-1.svg",description:"A compact camera for capturing special moments."},
  {id:19,name:"Vision Mirrorless",category:"Cameras",price:549,rate:4.9,reviews:400,badge:"Hot",image:"images/camera-2.svg",description:"A versatile mirrorless camera for photography."},
  {id:20,name:"Fast Charger 65W",category:"Accessories",price:29,rate:4.7,reviews:230,badge:"Sale",image:"images/charger.svg",description:"A compact fast charger for compatible devices."},
  {id:21,name:"Slim Wireless Keyboard",category:"Accessories",price:49,rate:4.5,reviews:140,badge:"",image:"images/keyboard-1.svg",description:"A slim keyboard with a minimal design."},
  {id:22,name:"Retro Mechanical Keyboard",category:"Accessories",price:89,rate:4.8,reviews:380,badge:"New",image:"images/keyboard-2.svg",description:"A retro-inspired mechanical keyboard."},
  {id:23,name:"Glide Wireless Mouse",category:"Accessories",price:25,rate:4.4,reviews:310,badge:"",image:"images/mouse.svg",description:"A comfortable wireless mouse for everyday work."}
];

const $ = (selector) => document.querySelector(selector);
const productsGrid = $("#productsGrid");
const categoryButtons = document.querySelectorAll(".category-btn");
const priceRange = $("#priceRange");
const priceValue = $("#priceValue");
const searchInput = $("#searchInput");
const sortSelect = $("#sortSelect");
const productsCount = $("#productsCount");
const emptyMessage = $("#emptyMessage");
const productModal = $("#productModal");
let selectedCategory = "All";
let maximumPrice = Number(priceRange.value);
let searchText = "";
let cartItems = 0;
let currentProduct = null;

function updateCategoryCounts() {
  document.querySelectorAll("[data-count]").forEach((count) => {
    const category = count.dataset.count;
    count.textContent = category === "All"
      ? products.length
      : products.filter((product) => product.category === category).length;
  });
}

function displayProducts(items) {
  productsGrid.innerHTML = "";
  productsCount.textContent = `Showing ${items.length} products`;
  emptyMessage.style.display = items.length ? "none" : "block";

  items.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.productId = product.id;
    card.innerHTML = `
      <div class="product-image">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <span class="product-category">${product.category}</span>
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-title-price">
          <h3 class="product-title">${product.name}</h3>
          <span class="product-price">$${product.price}</span>
        </div>
        <p class="product-rating"><span class="star">★</span> ${product.rate} (${product.reviews} reviews)</p>
        <div class="product-actions">
          <button class="add-cart" type="button">Add to Cart</button>
          <button class="view-details" type="button">View</button>
        </div>
      </div>`;
    productsGrid.appendChild(card);
  });
}

function filterProducts() {
  let filtered = products.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesPrice = product.price <= maximumPrice;
    const query = searchText.toLowerCase();
    const matchesSearch = product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);
    return matchesCategory && matchesPrice && matchesSearch;
  });

  if (sortSelect.value === "low") filtered.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "high") filtered.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "rating") filtered.sort((a, b) => b.rate - a.rate);
  displayProducts(filtered);
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    filterProducts();
  });
});

priceRange.addEventListener("input", () => {
  maximumPrice = Number(priceRange.value);
  priceValue.textContent = `$${maximumPrice}`;
  filterProducts();
});

searchInput.addEventListener("input", () => {
  searchText = searchInput.value.trim();
  filterProducts();
});

sortSelect.addEventListener("change", filterProducts);
$("#focusSearch").addEventListener("click", () => searchInput.focus());

function addToCart(button) {
  cartItems += 1;
  $(".cart-count").textContent = cartItems;
  if (button) {
    const oldText = button.textContent;
    button.textContent = "Added ✓";
    button.disabled = true;
    setTimeout(() => {
      button.textContent = oldText;
      button.disabled = false;
    }, 1000);
  }
}

function openProductModal(product) {
  currentProduct = product;
  $("#modalImage").src = product.image;
  $("#modalImage").alt = product.name;
  $("#modalName").textContent = product.name;
  $("#modalCategory").textContent = product.category;
  $("#modalDescription").textContent = product.description;
  $("#modalRating").textContent = `★ ${product.rate} (${product.reviews} reviews)`;
  $("#modalPrice").textContent = `$${product.price}`;
  productModal.classList.add("show");
  productModal.setAttribute("aria-hidden", "false");
}

function closeProductModal() {
  productModal.classList.remove("show");
  productModal.setAttribute("aria-hidden", "true");
}

productsGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".product-card");
  if (!card) return;
  const product = products.find((item) => item.id === Number(card.dataset.productId));
  if (!product) return;

  if (event.target.closest(".add-cart")) addToCart(event.target.closest(".add-cart"));
  if (event.target.closest(".view-details")) openProductModal(product);
});

$("#closeModal").addEventListener("click", closeProductModal);
productModal.addEventListener("click", (event) => {
  if (event.target === productModal) closeProductModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProductModal();
});
$("#modalAddCart").addEventListener("click", () => {
  if (currentProduct) addToCart();
  closeProductModal();
});

updateCategoryCounts();
displayProducts(products);
