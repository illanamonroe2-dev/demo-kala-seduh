const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS322orAYuOOUYjYESfxSw44Q9M_ak8zhY0FlWWzpEV0NY0LOIzI2gsE0P1cMUB0OiB9VUtPykw99aK/pub?gid=0&single=true&output=csv";
const WHATSAPP_NUMBER = "6281234567890";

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

const statusDot = document.getElementById("status-dot");
const statusText = document.getElementById("status-text");
const qrDot = document.getElementById("qr-dot");
const qrText = document.getElementById("qr-text");
const categoryBar = document.getElementById("category-bar");
const menuList = document.getElementById("menu-list");
const tableInput = document.getElementById("table-input");
const customerNameInput = document.getElementById("customer-name");
const cartList = document.getElementById("cart-list");
const totalItemsEl = document.getElementById("total-items");
const totalPriceEl = document.getElementById("total-price");
const waDetails = document.getElementById("wa-details");
const waPreviewEl = document.getElementById("wa-preview");
const refreshBtn = document.getElementById("refresh-btn");
const resetBtn = document.getElementById("reset-btn");
const sendWaBtn = document.getElementById("send-wa-btn");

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

function detectTableFromURL() {
  const params = new URLSearchParams(window.location.search);
  const meja = (params.get("meja") || "").trim();

  if (meja) {
    qrDetected = true;
    tableInput.value = meja;
    qrDot.className = "dot dot-ok";
    qrText.textContent = "Meja " + meja + " (QR)";
  } else {
    qrDetected = false;
    qrDot.className = "dot dot-warn";
    qrText.textContent = "Meja manual";
  }
}

async function loadMenu() {
  if (!CSV_URL || CSV_URL === "TEMPEL_URL_CSV_GOOGLE_SHEETS_DI_SINI") {
    menuItems = FALLBACK_MENU.slice();
    setStatus("dot-warn", "Data demo lokal");
    renderCategories();
    renderMenu();
    updateSummary();
    return;
  }

  setStatus("dot-warn", "Menyinkronkan Sheets...");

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
    setStatus("dot-ok", "Google Sheets · " + parsed.length + " menu");
  } catch (err) {
    menuItems = FALLBACK_MENU.slice();
    setStatus("dot-err", "Gagal muat CSV");
  }

  renderCategories();
  renderMenu();
  updateSummary();
}

function renderCategories() {
  const categories = ["Semua"];
  menuItems.forEach((item) => {
    if (!categories.includes(item.kategori)) {
      categories.push(item.kategori);
    }
  });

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

function renderMenu() {
  menuList.textContent = "";
  const filtered = activeCategory === "Semua"
    ? menuItems
    : menuItems.filter((item) => item.kategori === activeCategory);

  filtered.forEach((item) => {
    const isAvailable = item.status === "tersedia";
    const qty = cart[item.id] || 0;

    const article = document.createElement("article");
    article.className = "menu-item" + (isAvailable ? "" : " is-soldout");

    const info = document.createElement("div");
    info.className = "menu-info";

    const heading = document.createElement("div");
    heading.className = "menu-heading";

    const title = document.createElement("h3");
    title.className = "menu-name";
    title.textContent = item.nama;
    heading.appendChild(title);

    const cat = document.createElement("span");
    cat.className = "menu-cat";
    cat.textContent = item.kategori;
    heading.appendChild(cat);

    if (!isAvailable) {
      const sold = document.createElement("span");
      sold.className = "soldout-tag";
      sold.textContent = "Habis";
      heading.appendChild(sold);
    }

    info.appendChild(heading);

    if (item.deskripsi) {
      const desc = document.createElement("p");
      desc.className = "menu-desc";
      desc.textContent = item.deskripsi;
      info.appendChild(desc);
    }

    const right = document.createElement("div");
    right.className = "menu-right";

    const price = document.createElement("span");
    price.className = "menu-price";
    price.textContent = formatRupiah(item.harga);
    right.appendChild(price);

    const stepper = document.createElement("div");
    stepper.className = "stepper";

    const btnMinus = document.createElement("button");
    btnMinus.type = "button";
    btnMinus.className = "step-btn";
    btnMinus.textContent = "-";
    btnMinus.disabled = !isAvailable || qty === 0;
    btnMinus.addEventListener("click", () => changeQty(item.id, -1));

    const val = document.createElement("span");
    val.className = "step-val";
    val.textContent = String(qty);

    const btnPlus = document.createElement("button");
    btnPlus.type = "button";
    btnPlus.className = "step-btn";
    btnPlus.textContent = "+";
    btnPlus.disabled = !isAvailable;
    btnPlus.addEventListener("click", () => changeQty(item.id, 1));

    stepper.appendChild(btnMinus);
    stepper.appendChild(val);
    stepper.appendChild(btnPlus);
    right.appendChild(stepper);

    article.appendChild(info);
    article.appendChild(right);
    menuList.appendChild(article);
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
      selected.push({ nama: item.nama, qty, subtotal });
      lines.push("- " + item.nama + " x" + qty + " = " + formatRupiah(subtotal));
    }
  });

  if (totalItems === 0) {
    return { selected: [], totalItems: 0, totalPrice: 0, message: "" };
  }

  const mejaVal = tableInput.value.trim();
  const namaVal = customerNameInput.value.trim();
  const headerLines = ["PESANAN KALA SEDUH"];

  if (mejaVal) {
    headerLines.push("Meja: " + mejaVal + (qrDetected ? " (QR)" : ""));
  } else {
    headerLines.push("Meja: Ambil sendiri");
  }

  if (namaVal) {
    headerLines.push("Nama: " + namaVal);
  }

  const message = headerLines.join("\n") + "\n---\n" + lines.join("\n") + "\n---\nTotal: " + formatRupiah(totalPrice);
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
    waDetails.hidden = true;
    waDetails.open = false;
  } else {
    summary.selected.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "cart-row";

      const left = document.createElement("span");
      left.className = "cart-row-name";
      left.textContent = entry.nama;

      const qtySpan = document.createElement("span");
      qtySpan.className = "cart-row-qty";
      qtySpan.textContent = "×" + entry.qty;
      left.appendChild(qtySpan);

      const sub = document.createElement("span");
      sub.className = "cart-row-sub";
      sub.textContent = formatRupiah(entry.subtotal);

      row.appendChild(left);
      row.appendChild(sub);
      cartList.appendChild(row);
    });
    waDetails.hidden = false;
  }

  totalItemsEl.textContent = summary.totalItems + " item";
  totalPriceEl.textContent = formatRupiah(summary.totalPrice);
  waPreviewEl.textContent = summary.message;
  sendWaBtn.disabled = summary.totalItems === 0;
}

tableInput.addEventListener("input", () => {
  qrDetected = false;
  updateSummary();
});
customerNameInput.addEventListener("input", updateSummary);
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