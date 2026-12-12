const pizzas = [
  {
    id: 1,
    name: "Classic Cheese",
    price: 299,
    category: "Classic",
    badge: "BEST SELLER",
    rating: "4.9",
    description:
      "A timeless favorite with rich tomato sauce and melted mozzarella.",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 2,
    name: "Pepperoni",
    price: 349,
    category: "Classic",
    badge: "FAN FAVORITE",
    rating: "5.0",
    description:
      "Savory pepperoni slices, rich tomato sauce, and gooey mozzarella.",
    image:
      "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 3,
    name: "Hawaiian",
    fallback: "images/hawaiian.svg",
    price: 329,
    category: "Classic",
    badge: "SWEET & SAVORY",
    rating: "4.8",
    description: "A sunny mix of ham, pineapple, and melted cheese.",
    image:
      "https://images.unsplash.com/photo-1562835155-a7c2a225e97d?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 4,
    name: "Garden Veggie",
    price: 319,
    category: "Veggie",
    badge: "MEAT-FREE",
    rating: "4.8",
    description: "Bell peppers, mushrooms, onions, olives, and mozzarella.",
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 5,
    name: "Meat Lovers",
    fallback: "images/meat-lovers.svg",
    price: 399,
    category: "Meat",
    badge: "LOADED",
    rating: "4.9",
    description: "A hearty mix of pepperoni, ham, sausage, and seasoned beef.",
    image:
      "https://images.unsplash.com/photo-1705286324371-d6a6d9519dc2?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 6,
    name: "Four Cheese",
    price: 379,
    category: "Special",
    badge: "CHEESE PLEASE",
    rating: "4.9",
    description: "Mozzarella, cheddar, parmesan, and creamy cheese blend.",
    image:
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 7,
    name: "BBQ Chicken",
    price: 369,
    category: "Meat",
    badge: "SMOKY",
    rating: "4.8",
    description: "Tender chicken, smoky barbecue sauce, and red onions.",
    image:
      "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 8,
    name: "Buffalo Chicken",
    price: 389,
    category: "Meat",
    badge: "A LITTLE KICK",
    rating: "4.7",
    description: "Spicy buffalo chicken with creamy ranch and mozzarella.",
    image:
      "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 9,
    name: "Creamy Carbonara",
    price: 389,
    category: "Special",
    badge: "CREAMY",
    rating: "4.9",
    description: "Creamy white sauce, bacon bits, mushrooms, and parmesan.",
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 10,
    name: "All-Meat Supreme",
    price: 429,
    category: "Meat",
    badge: "MEAT FEAST",
    rating: "5.0",
    description:
      "Pepperoni, ham, beef, sausage, and a generous cheese topping.",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 11,
    name: "Bacon Cheeseburger",
    price: 399,
    category: "Special",
    badge: "HOUSE SPECIAL",
    rating: "4.8",
    description:
      "Beef, crispy bacon, cheddar, pickles, and burger-style sauce.",
    image:
      "https://images.unsplash.com/photo-1548369937-47519962c11a?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 14,
    name: "Mediterranean",
    price: 379,
    category: "Veggie",
    badge: "FRESH PICK",
    rating: "4.8",
    description: "Black olives, tomatoes, spinach, feta, and herbs.",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 17,
    name: "Spicy Italian",
    price: 389,
    category: "Meat",
    badge: "SPICY",
    rating: "4.8",
    description: "Spicy salami, chili flakes, mozzarella, and tomato sauce.",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 18,
    name: "Garlic Shrimp",
    price: 449,
    category: "Special",
    badge: "SEAFOOD",
    rating: "4.8",
    description: "Juicy shrimp, roasted garlic, herbs, and creamy cheese.",
    image:
      "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 20,
    name: "Mexican Fiesta",
    price: 379,
    category: "Special",
    badge: "FIESTA",
    rating: "4.7",
    description: "Seasoned beef, jalapeños, corn, onions, and cheddar.",
    image:
      "https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 21,
    name: "Roasted Garlic",
    price: 329,
    category: "Veggie",
    badge: "GARLIC LOVERS",
    rating: "4.7",
    description: "Roasted garlic, mushrooms, mozzarella, and fresh herbs.",
    image:
      "https://images.unsplash.com/photo-1571066811602-716837d681de?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 22,
    name: "Cheesy Spinach",
    fallback: "images/cheesy-spinach.svg",
    price: 349,
    category: "Veggie",
    badge: "GREEN GOODNESS",
    rating: "4.7",
    description: "Spinach, creamy cheese sauce, mozzarella, and parmesan.",
    image:
      "https://i.pinimg.com/736x/b4/79/8f/b4798f40d4d74e27805b3c3c738c5a4d.jpg",
  },
];

const DELIVERY_FEE = 50;
const FREE_DELIVERY_MINIMUM = 999;
let cart = [];
let activeCategory = "All";
let favorites = new Set();

const $ = (id) => document.getElementById(id);
const peso = (amount) =>
  new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" }).format(
    amount,
  );

function displayPizzas() {
  const search = $("pizzaSearch").value.trim().toLowerCase();
  let visible = pizzas.filter(
    (pizza) =>
      (activeCategory === "All" || pizza.category === activeCategory) &&
      (pizza.name.toLowerCase().includes(search) ||
        pizza.description.toLowerCase().includes(search)),
  );

  const sort = $("sortPizzas").value;
  if (sort === "low") visible.sort((a, b) => a.price - b.price);
  if (sort === "high") visible.sort((a, b) => b.price - a.price);
  if (sort === "name") visible.sort((a, b) => a.name.localeCompare(b.name));

  $("resultCount").textContent =
    `Showing ${visible.length} delicious ${visible.length === 1 ? "pizza" : "pizzas"}`;
  if (!visible.length) {
    $("pizzaGrid").innerHTML =
      '<div class="no-results"><strong>No slices found.</strong>Try another pizza name or category.</div>';
    return;
  }

  $("pizzaGrid").innerHTML = visible
    .map(
      (pizza, index) => `
    <article class="pizza-card" style="animation-delay:${Math.min(index, 12) * 35}ms">
      <div class="pizza-image-wrap">
        <img src="${pizza.image}" alt="${pizza.name} pizza" loading="lazy"
          onerror="this.onerror=null;this.src='${pizza.fallback || "https://placehold.co/800x500/f5e8da/c95a2c?text=JSlicious+Pizza"}'">
        <span class="pizza-badge">${pizza.badge}</span>
        <button class="favorite-btn ${favorites.has(pizza.id) ? "liked" : ""}" type="button" aria-label="Add ${pizza.name} to favorites" aria-pressed="${favorites.has(pizza.id)}" onclick="toggleFavorite(${pizza.id})">${favorites.has(pizza.id) ? "♥" : "♡"}</button>
      </div>
      <div class="pizza-info">
        <div class="pizza-meta"><h3>${pizza.name}</h3><span class="pizza-price">${peso(pizza.price)}</span></div>
        <p>${pizza.description}</p>
        <div class="pizza-card-bottom"><span class="pizza-rating"><span>★</span> ${pizza.rating} · ${pizza.category}</span><button class="add-button" type="button" onclick="addToCart(${pizza.id},this)">＋ Add</button></div>
      </div>
    </article>
  `,
    )
    .join("");
}

function toggleFavorite(id) {
  favorites.has(id) ? favorites.delete(id) : favorites.add(id);
  displayPizzas();
  showToast(
    favorites.has(id) ? "Added to your favorites ♥" : "Removed from favorites",
  );
}

function addToCart(id, button) {
  const item = cart.find((entry) => entry.id === id);
  if (item) item.quantity++;
  else cart.push({ id, quantity: 1 });
  updateCart();
  if (button) {
    button.classList.remove("added");
    void button.offsetWidth;
    button.classList.add("added");
  }
  showToast("A delicious choice! Added to your cart 🍕");
}

function changeQuantity(id, amount) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== id);
  updateCart();
}

function removeItem(id) {
  cart = cart.filter((entry) => entry.id !== id);
  updateCart();
  showToast("Pizza removed from your cart.");
}

function clearCart() {
  if (!cart.length) return;
  cart = [];
  updateCart();
  showToast("Your cart has been cleared.");
}

function getSubtotal() {
  return cart.reduce((sum, item) => {
    const pizza = pizzas.find((entry) => entry.id === item.id);
    return sum + pizza.price * item.quantity;
  }, 0);
}

function updateCart() {
  const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = getSubtotal();
  const delivery =
    subtotal === 0 || subtotal >= FREE_DELIVERY_MINIMUM ? 0 : DELIVERY_FEE;
  $("cartCount").textContent = quantity;
  $("cartItemLabel").textContent =
    `(${quantity} ${quantity === 1 ? "item" : "items"})`;

  if (!cart.length) {
    $("checkoutItems").innerHTML =
      `<div class="empty-cart"><span>🍕</span><h4>Your cart is waiting.</h4><p>Add a pizza you love and it will show up here.</p><a href="#menu" class="btn btn-dark">Browse pizzas <span>→</span></a></div>`;
  } else {
    $("checkoutItems").innerHTML = cart
      .map((item) => {
        const pizza = pizzas.find((entry) => entry.id === item.id);
        return `<div class="checkout-item">
        <img src="${pizza.image}" alt="${pizza.name}" onerror="this.onerror=null;this.src='${pizza.fallback || "https://placehold.co/120x120/f5e8da/c95a2c?text=Pizza"}'">
        <div><h4>${pizza.name}</h4><small>${peso(pizza.price)} each</small>
          <div class="quantity-controls">
            <button type="button" aria-label="Decrease ${pizza.name}" onclick="changeQuantity(${pizza.id},-1)">−</button>
            <span>${item.quantity}</span>
            <button type="button" aria-label="Increase ${pizza.name}" onclick="changeQuantity(${pizza.id},1)">+</button>
            <button type="button" class="remove-button" onclick="removeItem(${pizza.id})">Remove</button>
          </div>
        </div><strong class="item-price">${peso(pizza.price * item.quantity)}</strong>
      </div>`;
      })
      .join("");
  }

  $("subtotal").textContent = peso(subtotal);
  $("deliveryFee").textContent = peso(delivery);
  $("grandTotal").textContent = peso(subtotal + delivery);
  $("deliveryHint").textContent =
    subtotal >= FREE_DELIVERY_MINIMUM && subtotal > 0
      ? "You've unlocked free delivery! 🎉"
      : `Free delivery on orders of ${peso(FREE_DELIVERY_MINIMUM)} or more.`;
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function scrollToCart() {
  $("cart").scrollIntoView({ behavior: "smooth", block: "start" });
  $("cart").classList.remove("cart-highlight");
  setTimeout(() => $("cart").classList.add("cart-highlight"), 450);
}

function renderPaymentFields() {
  const selected = document.querySelector(
    'input[name="payment"]:checked',
  ).value;
  const fields = $("paymentFields");
  if (selected === "Card") {
    fields.innerHTML = `
      <label class="wide">Cardholder name<input id="cardName" type="text" placeholder="Name on card"></label>
      <label class="wide">Card number<input id="cardNumber" type="text" inputmode="numeric" maxlength="19" placeholder="0000 0000 0000 0000"></label>
      <label>Expiry date<input id="cardExpiry" type="text" placeholder="MM/YY" maxlength="5"></label>
      <label>CVV<input id="cardCvv" type="password" inputmode="numeric" maxlength="4" placeholder="123"></label>
      <p class="payment-hint">Demo checkout only. Do not enter real card details.</p>`;
  } else if (selected === "GCash" || selected === "Maya") {
    fields.innerHTML = `<label class="wide">${selected} mobile number<input id="walletNumber" type="tel" maxlength="11" placeholder="09XXXXXXXXX"></label><p class="payment-hint">Demo only. No payment request will be sent to your wallet.</p>`;
  } else {
    fields.innerHTML =
      '<p class="payment-hint">Pay in cash when your pizza is delivered.</p>';
  }
}

function validPhone(value) {
  return /^09\d{9}$/.test(value);
}

function handleCheckout(event) {
  event.preventDefault();
  const message = $("formMessage");
  message.className = "form-message";
  const name = $("customerName").value.trim();
  const phone = $("phone").value.trim();
  const address = $("address").value.trim();

  if (!cart.length) {
    message.textContent =
      "Your cart is empty. Please add a pizza before checking out.";
    message.classList.add("error");
    scrollToCart();
    return;
  }
  if (!name || !address || !validPhone(phone)) {
    message.textContent =
      "Please enter your name, complete delivery address, and a valid 11-digit mobile number (09XXXXXXXXX).";
    message.classList.add("error");
    return;
  }

  const payment = document.querySelector('input[name="payment"]:checked').value;
  if (payment === "Card") {
    const cardName = $("cardName").value.trim();
    const cardNumber = $("cardNumber").value.replace(/\s/g, "");
    const expiry = $("cardExpiry").value.trim();
    const cvv = $("cardCvv").value.trim();
    if (
      !cardName ||
      !/^\d{13,19}$/.test(cardNumber) ||
      !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry) ||
      !/^\d{3,4}$/.test(cvv)
    ) {
      message.textContent =
        "Please enter valid sample card details to continue.";
      message.classList.add("error");
      return;
    }
  }
  if (payment === "GCash" || payment === "Maya") {
    if (!validPhone($("walletNumber").value.trim())) {
      message.textContent = `Please enter a valid 11-digit ${payment} mobile number.`;
      message.classList.add("error");
      return;
    }
  }

  const orderNo = "JS" + Date.now().toString().slice(-6);
  const total =
    getSubtotal() + (getSubtotal() >= FREE_DELIVERY_MINIMUM ? 0 : DELIVERY_FEE);
  message.textContent = `Order ${orderNo} placed! Total: ${peso(total)}. Payment: ${payment}. Demo confirmation only.`;
  message.classList.add("success");
  showToast("Your JSlicious order has been placed! 🎉");
  cart = [];
  updateCart();
  event.target.reset();
  renderPaymentFields();
  applyUser();
}

function setupAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );
    revealElements.forEach((el) => observer.observe(el));
  } else revealElements.forEach((el) => el.classList.add("visible"));

  const backTop = $("backTop");
  window.addEventListener(
    "scroll",
    () => {
      backTop.classList.toggle("show", window.scrollY > 550);
      const sections = ["home", "menu", "story", "cart"];
      let current = "home";
      sections.forEach((id) => {
        const section = $(id);
        if (section && window.scrollY >= section.offsetTop - 150) current = id;
      });
      document.querySelectorAll(".main-nav a").forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + current,
        );
      });
    },
    { passive: true },
  );
}

$("cartToggle").addEventListener("click", scrollToCart);
$("backTop").addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);
$("clearCart").addEventListener("click", clearCart);
$("pizzaSearch").addEventListener("input", displayPizzas);
$("sortPizzas").addEventListener("change", displayPizzas);
$("categoryTabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document
    .querySelectorAll(".category-tab")
    .forEach((tab) => tab.classList.toggle("active", tab === button));
  displayPizzas();
});
document
  .querySelectorAll('input[name="payment"]')
  .forEach((radio) => radio.addEventListener("change", renderPaymentFields));
$("checkoutForm").addEventListener("submit", handleCheckout);

/* ---------- DEMO LOGIN ---------- */
const USER_KEY = "jsliciousUser";
let currentUser = null;

function loadUser() {
  try {
    currentUser = JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    currentUser = null;
  }
}
function saveUser() {
  try {
    if (currentUser)
      localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
    else localStorage.removeItem(USER_KEY);
  } catch {
    /* storage unavailable: login lasts for this visit only */
  }
}
function applyUser() {
  $("accountLabel").textContent = currentUser
    ? "Hi, " + currentUser.name.split(" ")[0]
    : "Log in";
  $("authGuest").hidden = !!currentUser;
  $("authMember").hidden = !currentUser;
  if (currentUser) {
    $("authWelcome").textContent = currentUser.name + " · " + currentUser.phone;
    $("customerName").value = currentUser.name;
    $("phone").value = currentUser.phone;
  }
}
function handleLogin(event) {
  event.preventDefault();
  const name = $("loginName").value.trim();
  const phone = $("loginPhone").value.trim();
  if (name.length < 2 || !validPhone(phone)) {
    $("authError").textContent =
      "Enter your name and a valid mobile number (09XXXXXXXXX).";
    return;
  }
  currentUser = { name, phone };
  saveUser();
  applyUser();
  $("authError").textContent = "";
  $("authDialog").close();
  showToast("Welcome, " + name.split(" ")[0] + "! 🍕");
}
function logout() {
  currentUser = null;
  saveUser();
  $("customerName").value = "";
  $("phone").value = "";
  $("authDialog").close();
  applyUser();
  showToast("You've been logged out.");
}

$("accountToggle").addEventListener("click", () => $("authDialog").showModal());
$("authClose").addEventListener("click", () => $("authDialog").close());
$("authDialog").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) e.currentTarget.close();
});
$("loginForm").addEventListener("submit", handleLogin);
$("logoutBtn").addEventListener("click", logout);

displayPizzas();
updateCart();
renderPaymentFields();
loadUser();
applyUser();
setupAnimations();

window.addEventListener("load", () => {
  setTimeout(() => $("loader").classList.add("hide"), 650);
});
setTimeout(() => $("loader").classList.add("hide"), 3000);
