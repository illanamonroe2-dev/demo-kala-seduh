const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS322orAYuOOUYjYESfxSw44Q9M_ak8zhY0FlWWzpEV0NY0LOIzI2gsE0P1cMUB0OiB9VUtPykw99aK/pub?gid=0&single=true&output=csv";
const WHATSAPP_NUMBER = "6281234567890";

const CATEGORY_ORDER = [
  "Signature",
  "Kopi",
  "Non-Kopi",
  "Mocktail",
  "Cemilan",
  "Makanan Berat"
];

const FALLBACK_MENU = [
  {
    id: "1",
    nama: "Es Kopi Susu Gula Aren",
    kategori: "Kopi",
    harga: 18000,
    status: "tersedia",
    deskripsi: "Espresso house blend dengan susu segar dan gula aren"
  },
  {
    id: "2",
    nama: "Matcha Latte",
    kategori: "Non-Kopi",
    harga: 22000,
    status: "tersedia",
    deskripsi: "Matcha Jepang dengan susu creamy"
  },
  {
    id: "3",
    nama: "Americano",
    kategori: "Kopi",
    harga: 15000,
    status: "habis",
    deskripsi: "Double shot espresso dan air mineral"
  },
  {
    id: "4",
    nama: "Kentang Goreng",
    kategori: "Cemilan",
    harga: 16000,
    status: "tersedia",
    deskripsi: "Porsi reguler dengan saus sambal"
  }
];

let menuItems = [];
let cart = {};
let activeCategory = "Semua";
let qrDetected = false;

const tableTrigger = document.getElementById("table-trigger");
const openDrawerBtn = document.getElementById("open-drawer-btn");
const topbarCount = document.getElementById("topbar-count");
const categoryBar = document.getElementById("category-bar");
const menuContainer = document.getElementById("menu-container");
const statusDot = document.getElementById("status-dot");
const statusText = document.getElementById("status-text");
const refreshBtn = document.getElementById("refresh-btn");

const floatingBar = document.getElementById("floating-bar");
const floatingSummary = document.getElementById("floating-summary");
const floatingOpenBtn = document.getElementById("floating-open-btn");

const drawerBackdrop = document.getElementById("drawer-backdrop");
const orderDrawer = document.getElementById("order-drawer");
const closeDrawerBtn = document.getElementById("close-drawer-btn");
const tableInput = document.getElementById("table-input");
const tableQrBadge = document.getElementById("table-qr-badge");
const customerNameInput = document.getElementById("customer-name");
const orderNoteInput = document.getElementById("order-note");
const cartList = document.getElementById("cart-list");
const resetBtn = document.getElementById("reset-btn");
const totalItemsEl = document.getElementById("total-items");
const totalPriceEl = document.getElementById("total-price");
const sendWaBtn = document.getElementById("send-wa-btn");
const waDetails = document.getElementById("wa-details");
const waPreviewEl = document.getElementById("wa-preview");

function formatRupiah(amount) {
  return "Rp" + Number(amount).toLocaleString("id-ID");
}

function setStatus(dotClass, message) {
  statusDot.className = "dot " + dotClass;
  statusText.textContent = message;
}

function parseCSV(text) {
  const rows = [];
  let row = [];
  let value = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        value += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      row.push(value.trim());
      value = "";
    } else if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") {
        i++;
      }
      row.push(value.trim());
      if (row.some((cell) => cell !== "")) {
        rows.push(row);
      }
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  if (value.length > 0 || row.length > 0) {
    row.push(value.trim());
    if (row.some((cell) => cell !== "")) {
      rows.push(row);
    }
  }

  if (rows.length < 2) {
    return [];
  }

  const headers = rows[0].map((h) => h.toLowerCase());
  return rows.slice(1).map((cols, index) => {
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = cols[i] !== undefined ? cols[i] : "";
    });
    return {
      id: obj.id || String(index + 1),
      nama: obj.nama || "Tanpa Nama",
      kategori: obj.kategori || "Lainnya",
      harga: Number(String(obj.harga || "0").replace(/[^0-9]/g, "")) || 0,
      status: (obj.status || "tersedia").toLowerCase(),
      deskripsi: obj.deskripsi || ""
    };
  });
}

function getOrderedCategories() {
  const present = [];
  menuItems.forEach((item) => {
    if (!present.includes(item.kategori)) {
      present.push(item.kategori);
    }
  });

  const sorted = CATEGORY_ORDER.filter((cat) => present.includes(cat));
  present.forEach((cat) => {
    if (!sorted.includes(cat)) {
      sorted.push(cat);
    }
  });
  return sorted;
}

function updateTablePill() {
  const val = tableInput.value.trim();
  if (val) {
    tableTrigger.textContent = "Meja " + val;
    tableTrigger.classList.add("has-table");
  } else {
    tableTrigger.textContent = "Pilih Meja";
    tableTrigger.classList.remove("has-table");
  }
  tableQrBadge.hidden = !qrDetected;
}

function detectTableFromURL() {
  const params = new URLSearchParams(window.location.search);
  const meja = (params.get("meja") || "").trim();

  if (meja) {
    qrDetected = true;
    tableInput.value = meja;
  } else {
    qrDetected = false;
  }
  updateTablePill();
}

function openDrawer(focusTable = false) {
  drawerBackdrop.hidden = false;
  requestAnimationFrame(() => {
    drawerBackdrop.classList.add("is-open");
    orderDrawer.classList.add("is-open");
    orderDrawer.setAttribute("aria-hidden", "false");
  });
  document.body.classList.add("drawer-open");
  if (focusTable) {
    setTimeout(() => tableInput.focus(), 220);
  }
}

function closeDrawer() {
  drawerBackdrop.classList.remove("is-open");
  orderDrawer.classList.remove("is-open");
  orderDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
  setTimeout(() => {
    if (!orderDrawer.classList.contains("is-open")) {
      drawerBackdrop.hidden = true;
    }
  }, 250);
}

async function loadMenu() {
  if (!CSV_URL || CSV_URL === "TEMPEL_URL_CSV_GOOGLE_SHEETS_DI_SINI") {
    menuItems = FALLBACK_MENU.slice();
    setStatus("dot-warn", "Mode pratinjau lokal · " + menuItems.length + " sajian");
    renderCategories();
    renderMenu();
    updateSummary();
    return;
  }

  setStatus("dot-warn", "Menyinkronkan daftar menu...");

  try {
    const response = await fetch(CSV_URL, { cache: "no-store" });
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    const text = await response.text();
    const parsed = parseCSV(text);
    if (parsed.length === 0) {
      throw new Error("Data kosong");
    }
    menuItems = parsed;
    setStatus("dot-ok", "Sinkronisasi menu aktif · " + parsed.length + " sajian");
  } catch (err) {
    menuItems = FALLBACK_MENU.slice();
    setStatus("dot-err", "Gagal memuat data terbaru");
  }

  renderCategories();
  renderMenu();
  updateSummary();
}

function renderCategories() {
  const categories = ["Semua", ...getOrderedCategories()];

  if (!categories.includes(activeCategory)) {
    activeCategory = "Semua";
  }

  categoryBar.textContent = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-btn" + (cat === activeCategory ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderCategories();
      renderMenu();
    });
    categoryBar.appendChild(btn);
  });
}

function changeQty(id, delta) {
  const nextQty = (cart[id] || 0) + delta;
  if (nextQty <= 0) {
    delete cart[id];
  } else {
    cart[id] = nextQty;
  }
  renderMenu();
  updateSummary();
}

function createQtyPill(id, qty) {
  const pill = document.createElement("div");
  pill.className = "qty-pill";

  const btnMinus = document.createElement("button");
  btnMinus.type = "button";
  btnMinus.className = "qty-btn";
  btnMinus.setAttribute("aria-label", "Kurangi");
  btnMinus.textContent = "−";
  btnMinus.addEventListener("click", () => changeQty(id, -1));

  const num = document.createElement("span");
  num.className = "qty-num";
  num.textContent = String(qty);

  const btnPlus = document.createElement("button");
  btnPlus.type = "button";
  btnPlus.className = "qty-btn";
  btnPlus.setAttribute("aria-label", "Tambah");
  btnPlus.textContent = "+";
  btnPlus.addEventListener("click", () => changeQty(id, 1));

  pill.appendChild(btnMinus);
  pill.appendChild(num);
  pill.appendChild(btnPlus);
  return pill;
}

function createDishElement(item) {
  const isAvailable = item.status === "tersedia";
  const qty = cart[item.id] || 0;

  const article = document.createElement("article");
  article.className = "dish" + (isAvailable ? "" : " is-soldout");

  const body = document.createElement("div");
  body.className = "dish-body";

  const title = document.createElement("h3");
  title.className = "dish-title";
  title.textContent = item.nama;
  body.appendChild(title);

  if (item.deskripsi) {
    const desc = document.createElement("p");
    desc.className = "dish-desc";
    desc.textContent = item.deskripsi;
    body.appendChild(desc);
  }

  if (!isAvailable) {
    const sold = document.createElement("span");
    sold.className = "dish-sold";
    sold.textContent = "Habis hari ini";
    body.appendChild(sold);
  }

  const side = document.createElement("div");
  side.className = "dish-side";

  const price = document.createElement("span");
  price.className = "dish-price";
  price.textContent = formatRupiah(item.harga);
  side.appendChild(price);

  if (isAvailable) {
    if (qty === 0) {
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "add-btn";
      addBtn.setAttribute("aria-label", "Tambah " + item.nama);
      addBtn.textContent = "+";
      addBtn.addEventListener("click", () => changeQty(item.id, 1));
      side.appendChild(addBtn);
    } else {
      side.appendChild(createQtyPill(item.id, qty));
    }
  }

  article.appendChild(body);
  article.appendChild(side);
  return article;
}

function renderMenu() {
  menuContainer.textContent = "";

  const categoriesToRender = activeCategory === "Semua"
    ? getOrderedCategories()
    : [activeCategory];

  categoriesToRender.forEach((cat) => {
    const items = menuItems.filter((item) => item.kategori === cat);
    if (items.length === 0) {
      return;
    }

    const section = document.createElement("section");
    section.className = "menu-group";

    const head = document.createElement("div");
    head.className = "group-head";

    const title = document.createElement("h2");
    title.className = "group-title";
    title.textContent = cat;

    const count = document.createElement("span");
    count.className = "group-count";
    count.textContent = String(items.length).padStart(2, "0");

    head.appendChild(title);
    head.appendChild(count);
    section.appendChild(head);

    const list = document.createElement("div");
    list.className = "dish-list";
    items.forEach((item) => {
      list.appendChild(createDishElement(item));
    });

    section.appendChild(list);
    menuContainer.appendChild(section);
  });
}

function buildOrderSummary() {
  const selected = [];
  const lines = [];
  let totalItems = 0;
  let totalPrice = 0;

  menuItems.forEach((item) => {
    const qty = cart[item.id] || 0;
    if (qty > 0 && item.status === "tersedia") {
      const subtotal = qty * item.harga;
      totalItems += qty;
      totalPrice += subtotal;
      selected.push({ id: item.id, nama: item.nama, qty, subtotal });
      lines.push("- " + item.nama + " x" + qty + " = " + formatRupiah(subtotal));
    }
  });

  if (totalItems === 0) {
    return { selected: [], totalItems: 0, totalPrice: 0, message: "" };
  }

  const mejaVal = tableInput.value.trim();
  const namaVal = customerNameInput.value.trim();
  const noteVal = orderNoteInput.value.trim();
  const headerLines = ["PESANAN KALA SEDUH"];

  if (mejaVal) {
    headerLines.push("Meja: " + mejaVal + (qrDetected ? " (QR)" : ""));
  } else {
    headerLines.push("Meja: Bawa pulang / Ambil sendiri");
  }

  if (namaVal) {
    headerLines.push("Nama: " + namaVal);
  }

  let message = headerLines.join("\n") + "\n---\n" + lines.join("\n");
  if (noteVal) {
    message += "\nCatatan: " + noteVal;
  }
  message += "\n---\nTotal: " + formatRupiah(totalPrice);

  return { selected, totalItems, totalPrice, message };
}

function updateSummary() {
  const summary = buildOrderSummary();
  cartList.textContent = "";

  if (summary.selected.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-note";
    empty.textContent = "Belum ada sajian dipilih.";
    cartList.appendChild(empty);
    resetBtn.hidden = true;
    waDetails.hidden = true;
    waDetails.open = false;
    topbarCount.hidden = true;
    floatingBar.classList.remove("is-visible");
    floatingBar.setAttribute("aria-hidden", "true");
  } else {
    summary.selected.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "cart-row";

      const info = document.createElement("div");
      info.className = "cart-row-info";

      const name = document.createElement("div");
      name.className = "cart-row-name";
      name.textContent = entry.nama;

      const sub = document.createElement("div");
      sub.className = "cart-row-sub";
      sub.textContent = formatRupiah(entry.subtotal);

      info.appendChild(name);
      info.appendChild(sub);
      row.appendChild(info);
      row.appendChild(createQtyPill(entry.id, entry.qty));
      cartList.appendChild(row);
    });

    resetBtn.hidden = false;
    waDetails.hidden = false;
    topbarCount.hidden = false;
    topbarCount.textContent = String(summary.totalItems);
    floatingSummary.textContent = summary.totalItems + " item · " + formatRupiah(summary.totalPrice);
    floatingBar.classList.add("is-visible");
    floatingBar.setAttribute("aria-hidden", "false");
  }

  totalItemsEl.textContent = summary.totalItems + " item";
  totalPriceEl.textContent = formatRupiah(summary.totalPrice);
  waPreviewEl.textContent = summary.message;
  sendWaBtn.disabled = summary.totalItems === 0;
}

tableTrigger.addEventListener("click", () => openDrawer(true));
openDrawerBtn.addEventListener("click", () => openDrawer(false));
floatingOpenBtn.addEventListener("click", () => openDrawer(false));
closeDrawerBtn.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && orderDrawer.classList.contains("is-open")) {
    closeDrawer();
  }
});

tableInput.addEventListener("input", () => {
  qrDetected = false;
  updateTablePill();
  updateSummary();
});
customerNameInput.addEventListener("input", updateSummary);
orderNoteInput.addEventListener("input", updateSummary);
refreshBtn.addEventListener("click", loadMenu);

resetBtn.addEventListener("click", () => {
  cart = {};
  renderMenu();
  updateSummary();
});

sendWaBtn.addEventListener("click", () => {
  const summary = buildOrderSummary();
  if (summary.totalItems === 0) {
    return;
  }
  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(summary.message);
  window.open(url, "_blank", "noopener,noreferrer");
});

detectTableFromURL();
loadMenu();
