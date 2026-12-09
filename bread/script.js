/* =========================================================
   WHEAT & EMBER — site behaviour
   Edit the DATA section below to match your real shop:
   phone number, menu items and prices, daily specials.
   ========================================================= */

// ---------- EDIT ME: your WhatsApp number, digits only, with country code ----------
const WHATSAPP_NUMBER = "251900000000"; // e.g. Ethiopia +251 -> 251900000000

// ---------- EDIT ME: today's board, one list per day of week ----------
const DAILY_SPECIALS = {
  0: [ // Sunday
    { name: "Cardamom Bun", price: "Br 35" },
    { name: "Sunday Rye Loaf", price: "Br 90" },
  ],
  1: [ // Monday
    { name: "Classic Sourdough", price: "Br 85" },
    { name: "Almond Croissant", price: "Br 55" },
  ],
  2: [ // Tuesday
    { name: "Whole Wheat Batard", price: "Br 80" },
    { name: "Cinnamon Roll", price: "Br 45" },
  ],
  3: [ // Wednesday
    { name: "Rye Boule", price: "Br 90" },
    { name: "Pain au Chocolat", price: "Br 50" },
  ],
  4: [ // Thursday
    { name: "Focaccia Slab", price: "Br 65" },
    { name: "Lemon Drizzle Slice", price: "Br 60" },
  ],
  5: [ // Friday
    { name: "Baguette Trio", price: "Br 95" },
    { name: "Carrot Cake Slice", price: "Br 65" },
  ],
  6: [ // Saturday
    { name: "Sourdough Discard Pancakes", price: "Br 55" },
    { name: "Chocolate Fudge Slice", price: "Br 65" },
  ],
};

// ---------- EDIT ME: full menu ----------
const MENU = [
  {
    category: "Breads",
    items: [
      { name: "Classic Sourdough", desc: "Naturally leavened, 24hr ferment", price: "Br 85" },
      { name: "Whole Wheat Batard", desc: "Stone-milled flour", price: "Br 80" },
      { name: "Baguette", desc: "Thin crust, open crumb", price: "Br 40" },
      { name: "Rye Boule", desc: "Dense, dark, slightly sweet", price: "Br 90" },
    ],
  },
  {
    category: "Pastries",
    items: [
      { name: "Almond Croissant", desc: "Double-baked, frangipane filled", price: "Br 55" },
      { name: "Pain au Chocolat", desc: "Dark chocolate batons", price: "Br 50" },
      { name: "Cinnamon Roll", desc: "Brown butter icing", price: "Br 45" },
      { name: "Cheese Danish", desc: "Whipped cream cheese centre", price: "Br 48" },
    ],
  },
  {
    category: "Cakes",
    items: [
      { name: "Carrot Cake", desc: "Walnut, cream cheese frosting", price: "Br 65" },
      { name: "Chocolate Fudge", desc: "Dark chocolate ganache", price: "Br 65" },
      { name: "Lemon Drizzle", desc: "Candied lemon zest", price: "Br 60" },
    ],
  },
  {
    category: "Coffee & Drinks",
    items: [
      { name: "Espresso", desc: "Single or double", price: "Br 30" },
      { name: "Cappuccino", desc: "Steamed milk, dusted cocoa", price: "Br 40" },
      { name: "Flat White", desc: "Extra shot, micro-foam", price: "Br 42" },
      { name: "Iced Latte", desc: "Over ice, lightly sweetened", price: "Br 45" },
    ],
  },
];

// ---------- EDIT ME: opening hours (24h, by day index 0=Sun..6=Sat) ----------
const HOURS = {
  0: { open: 7,  close: 14 }, // Sunday
  1: { open: 6,  close: 19 },
  2: { open: 6,  close: 19 },
  3: { open: 6,  close: 19 },
  4: { open: 6,  close: 19 },
  5: { open: 6,  close: 19 },
  6: { open: 6,  close: 19 }, // Saturday
};

const DAY_NAMES = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

document.addEventListener("DOMContentLoaded", () => {
  renderBoard();
  renderMenu();
  updateOpenStatus();
  setupNavToggle();
  setupOrderForm();
});

/* ---------- Today's chalkboard ---------- */
function renderBoard(){
  const now = new Date();
  const dayIndex = now.getDay();
  const dateEl = document.getElementById("board-date");
  const listEl = document.getElementById("board-list");

  dateEl.textContent = `${DAY_NAMES[dayIndex]} · ${now.toLocaleDateString(undefined, { month: "long", day: "numeric" })}`;

  const specials = DAILY_SPECIALS[dayIndex] || [];
  listEl.innerHTML = specials.map(item => `
    <li>
      <span class="item-name">${escapeHtml(item.name)}</span>
      <span class="item-price">${escapeHtml(item.price)}</span>
    </li>
  `).join("");
}

/* ---------- Full menu ---------- */
function renderMenu(){
  const grid = document.getElementById("menu-grid");
  grid.innerHTML = MENU.map(cat => `
    <div class="menu-category">
      <h3>${escapeHtml(cat.category)}</h3>
      ${cat.items.map(item => `
        <div class="menu-item">
          <span class="menu-item-name">
            ${escapeHtml(item.name)}
            <span class="menu-item-desc">${escapeHtml(item.desc)}</span>
          </span>
          <span class="menu-item-price">${escapeHtml(item.price)}</span>
        </div>
      `).join("")}
    </div>
  `).join("");
}

/* ---------- Open / closed status ---------- */
function updateOpenStatus(){
  const el = document.getElementById("open-status");
  const now = new Date();
  const today = HOURS[now.getDay()];
  const hour = now.getHours() + now.getMinutes() / 60;

  if (today && hour >= today.open && hour < today.close){
    const closesIn = today.close - hour;
    el.textContent = closesIn < 1
      ? `Open now — closing within the hour`
      : `Open now — closes at ${formatHour(today.close)}`;
    el.classList.remove("closed");
  } else {
    el.textContent = "Closed right now — see hours above";
    el.classList.add("closed");
  }
}

function formatHour(h){
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:00 ${period}`;
}

/* ---------- Mobile nav ---------- */
function setupNavToggle(){
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("main-nav");

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Order form -> WhatsApp ---------- */
function setupOrderForm(){
  const form = document.getElementById("order-form");
  const hint = document.getElementById("form-hint");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const item = form.item.value.trim();
    const note = form.note.value.trim();

    if (!name || !item){
      hint.textContent = "Please fill in your name and what you'd like.";
      hint.style.color = "#B33A3A";
      return;
    }

    const message = [
      `Hi Wheat & Ember! My name is ${name}.`,
      `I'd like to order: ${item}.`,
      note ? `Note: ${note}` : null,
    ].filter(Boolean).join(" ");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");

    hint.style.color = "";
    hint.textContent = "Opening WhatsApp with your order ready to send…";
    form.reset();
  });
}

/* ---------- utils ---------- */
function escapeHtml(str){
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
