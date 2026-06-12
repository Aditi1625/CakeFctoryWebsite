  const formatMoney = (amount) => `Rs. ${Math.round(amount).toLocaleString("en-IN")}`;
const makeId = () => {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const options = {
  sponge: [
    { id: "vanilla", name: "Vanilla", price: 0, color: "#f5d39b" },
    { id: "chocolate", name: "Chocolate", price: 180, color: "#6b3f2f" },
    { id: "red-velvet", name: "Red Velvet", price: 220, color: "#b93d4b" },
    { id: "lemon", name: "Lemon", price: 160, color: "#f4dc65" },
    { id: "coffee", name: "Coffee", price: 200, color: "#9d6b4f" },
    { id: "pistachio", name: "Pistachio", price: 260, color: "#a9c874" }
  ],
  filling: [
    { id: "strawberry", name: "Strawberry", price: 140, color: "#f78aa7" },
    { id: "truffle", name: "Chocolate Truffle", price: 220, color: "#4a2a22" },
    { id: "mango", name: "Mango Curd", price: 160, color: "#ffb84d" },
    { id: "blueberry", name: "Blueberry", price: 190, color: "#6c5ba7" },
    { id: "cream-cheese", name: "Cream Cheese", price: 230, color: "#fff5df" },
    { id: "caramel", name: "Salted Caramel", price: 210, color: "#c77a3d" }
  ],
  frosting: [
    { id: "buttercream", name: "Buttercream", price: 160, color: "#fff1cf" },
    { id: "ganache", name: "Ganache", price: 240, color: "#38211b" },
    { id: "cream-cheese", name: "Cream Cheese", price: 220, color: "#fff9ec" },
    { id: "whipped", name: "Whipped Cream", price: 130, color: "#ffffff" },
    { id: "fondant", name: "Fondant", price: 280, color: "#f7b8c8" },
    { id: "matcha", name: "Matcha Cream", price: 250, color: "#9fcf86" }
  ],
  topping: [
    { id: "sprinkles", name: "Sprinkles", price: 90, color: "#e85378" },
    { id: "berries", name: "Fresh Berries", price: 180, color: "#a92f57" },
    { id: "choco-chip", name: "Choco Chips", price: 120, color: "#4a2a22" },
    { id: "macarons", name: "Mini Macarons", price: 260, color: "#80c6a5" },
    { id: "flowers", name: "Sugar Flowers", price: 240, color: "#ffd76f" },
    { id: "gold", name: "Gold Dust", price: 300, color: "#d9a72f" }
  ]
};

const products = [
  { name: "Muffins", desc: "Box of 4 soft bakery muffins.", price: 240, color: "#9d6b4f", radius: "38% 38% 48% 48%" },
  { name: "Chocolates", desc: "Handmade assorted chocolates.", price: 360, color: "#4a2a22", radius: "0.45rem" },
  { name: "Cookies", desc: "Crisp butter cookies, 8 pieces.", price: 220, color: "#d89b55", radius: "50%" },
  { name: "Cheesecakes", desc: "Mini baked cheesecakes, 2 pieces.", price: 420, color: "#fff1bd", radius: "42%" },
  { name: "Pastries", desc: "Fresh cream pastry selection.", price: 300, color: "#f7a0b8", radius: "0.5rem" },
  { name: "Donuts", desc: "Glazed donuts, box of 3.", price: 270, color: "#e85378", radius: "50%" },
  { name: "Croissants", desc: "Buttery croissants, 3 pieces.", price: 330, color: "#d99a4f", radius: "50% 50% 32% 32%" },
  { name: "Brownies", desc: "Fudgy chocolate brownies.", price: 290, color: "#5b3028", radius: "0.35rem" }
];

const state = {
  weight: 1,
  sponge: options.sponge[0],
  filling: options.filling[0],
  frosting: options.frosting[0],
  topping: options.topping[0],
  cart: []
};

const els = {
  weight: document.querySelector("#weight"),
  weightLabel: document.querySelector("#weightLabel"),
  scoreText: document.querySelector("#scoreText"),
  cakeTotal: document.querySelector("#cakeTotal"),
  grandTotal: document.querySelector("#grandTotal"),
  invoiceLines: document.querySelector("#invoiceLines"),
  orderNote: document.querySelector("#orderNote"),
   orderConfirmation: document.querySelector("#orderConfirmation"),
  placeOrderBtn: document.querySelector("#placeOrderBtn"),
  cakePreview: document.querySelector("#cakePreview"),
  toppingStage: document.querySelector("#toppingStage"),
  productGrid: document.querySelector("#productGrid"),
  billingForm: document.querySelector("#billingForm")
};

function optionMarkup(type, item, index) {
  const checked = index === 0 ? "checked" : "";
  return `
    <label class="choice">
      <input type="radio" name="${type}" value="${item.id}" ${checked}>
      <span>${item.name}<small>+${formatMoney(item.price)}</small></span>
    </label>
  `;
}

function renderChoices() {
  Object.keys(options).forEach((type) => {
    const target = document.querySelector(`#${type}Choices`);
    target.innerHTML = options[type].map((item, index) => optionMarkup(type, item, index)).join("");
    target.addEventListener("change", (event) => {
      const selected = options[type].find((item) => item.id === event.target.value);
      state[type] = selected;
      updateCake();
    });
  });
}

function cakePrice() {const basePerKg = 950;
  const optionTotal = state.sponge.price + state.filling.price + state.frosting.price + state.topping.price;
  return state.weight * basePerKg + optionTotal * state.weight;
}

function updateToppings() {
  const positions = [
    [10, 52], [24, 26], [38, 47], [52, 24], [66, 48], [80, 31], [45, 12], [18, 18], [72, 12]
  ];
  els.toppingStage.innerHTML = positions.map(([left, top], index) => {
    const delay = index * 0.04;
    return `<span class="topper" style="left:${left}%; top:${top}%; --topper-color:${state.topping.color}; animation-delay:${delay}s"></span>`;
  }).join("");
}

function updateCake() {
  els.weightLabel.textContent = `${state.weight.toFixed(1)} kg`;
  els.cakePreview.style.setProperty("--sponge", state.sponge.color);
  els.cakePreview.style.setProperty("--filling", state.filling.color);
  els.cakePreview.style.setProperty("--frosting", state.frosting.color);
  els.cakeTotal.textContent = formatMoney(cakePrice());
  els.scoreText.textContent = state.weight >= 2.5 ? "Party Boss" : state.topping.id === "gold" ? "Royal Bake" : "Sweet Start";
  updateToppings();
}

function cakeLine() {
  return {
    id: makeId(),
    name: `${state.weight.toFixed(1)} kg ${state.sponge.name} Cake`,
    meta: `${state.filling.name}, ${state.frosting.name}, ${state.topping.name}`,
    price: cakePrice()
  };
}

function renderProducts() {
  els.productGrid.innerHTML = products.map((product, index) => `
    <article class="product-card">
      <div class="product-art" style="--product-color:${product.color}; --product-radius:${product.radius}" role="img" aria-label="${product.name}"></div>
      <div>
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
      </div>
      <footer>
        <span class="product-price">${formatMoney(product.price)}</span>
        <button class="product-btn" type="button" data-product="${index}">Add</button>
      </footer>
    </article>
  `).join("");

  els.productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-product]");
    if (!button) return;
    const product = products[Number(button.dataset.product)];
    state.cart.push({
      id: makeId(),
      name: product.name,
      meta: product.desc,
      price: product.price
    });
    renderInvoice();
  });
}

function renderInvoice() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price, 0);
  els.grandTotal.textContent = formatMoney(subtotal);
  els.placeOrderBtn.disabled = state.cart.length === 0;
  els.orderConfirmation.textContent = "";
  if (state.cart.length === 0) {
    els.invoiceLines.innerHTML = "";
    els.orderNote.textContent = "Your custom cake and treats will appear here.";
    return;
  }

  els.invoiceLines.innerHTML = state.cart.map((item) => `
    <div class="invoice-line">
      <div>
        <strong>${item.name}</strong>
        <span>${item.meta}</span>
      </div>
      <strong>${formatMoney(item.price)}</strong>
      <button class="remove-line" type="button" aria-label="Remove ${item.name}" data-remove="${item.id}">&times;</button>
    </div>
  `).join("");

  const name = document.querySelector("#customerName").value.trim() || "Guest";
  const date = document.querySelector("#eventDate").value;
  const message = document.querySelector("#cakeMessage").value.trim();
  const phone = document.querySelector("#customerPhone").value.trim();
  const details = [
    `Order for ${name}`,
    date ? `celebration on ${date}` : "",
    message ? `message: "${message}"` : "",
    phone ? `phone: ${phone}` : ""
  ].filter(Boolean).join(" - ");
  els.orderNote.textContent = details;
}

document.querySelector("#addCakeBtn").addEventListener("click", () => {
  state.cart.push(cakeLine());
  renderInvoice();
  document.querySelector("#bill").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#clearBillBtn").addEventListener("click", () => {
  state.cart = [];
  renderInvoice();
});
els.placeOrderBtn.addEventListener("click", () => {
  if (state.cart.length === 0) {
    els.orderConfirmation.textContent = "Add a cake or bakery treat before placing the order.";
    return;
  }

  const name = document.querySelector("#customerName").value.trim() || "Guest";
  const total = els.grandTotal.textContent;
  els.orderConfirmation.textContent = `Order placed for ${name}. Total bill: ${total}.`;
});

els.invoiceLines.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  state.cart = state.cart.filter((item) => item.id !== button.dataset.remove);
  renderInvoice();
});

els.weight.addEventListener("input", (event) => {
  state.weight = Number(event.target.value);
  updateCake();
});

els.billingForm.addEventListener("input", renderInvoice);

renderChoices();
renderProducts();
updateCake();
renderInvoice();