// ---------- color helpers ----------
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
  const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255);
  return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

// ---------- bag illustrations (inline SVG) ----------
function bagSVG(type, color) {
  const d = shade(color, -0.14);   // darker
  const l = shade(color, 0.12);    // lighter
  const gold = "#d9b56b";
  const shapes = {
    tote: `
      <path d="M68 70 C68 30 132 30 132 70" fill="none" stroke="${d}" stroke-width="9" stroke-linecap="round"/>
      <path d="M45 70 H155 L168 178 Q168 186 160 186 H40 Q32 186 32 178 Z" fill="${color}"/>
      <path d="M45 70 H155 L157 86 H43 Z" fill="${d}" opacity=".5"/>
      <rect x="88" y="104" width="24" height="16" rx="4" fill="${gold}"/>
      <path d="M50 92 L40 176" stroke="${l}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`,
    shoulder: `
      <path d="M58 92 C40 20 160 20 142 92" fill="none" stroke="${d}" stroke-width="8" stroke-linecap="round"/>
      <path d="M30 100 Q30 88 44 88 H156 Q170 88 170 100 Q166 168 100 172 Q34 168 30 100 Z" fill="${color}"/>
      <path d="M30 100 Q100 132 170 100 Q170 88 156 88 H44 Q30 88 30 100 Z" fill="${d}"/>
      <circle cx="100" cy="122" r="7" fill="${gold}"/>
      <path d="M46 120 Q60 150 90 160" stroke="${l}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`,
    cross: `
      <path d="M44 96 L100 18 L156 96" fill="none" stroke="${d}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="34" y="88" width="132" height="92" rx="18" fill="${color}"/>
      <path d="M34 106 Q34 88 52 88 H148 Q166 88 166 106 V128 Q100 150 34 128 Z" fill="${d}"/>
      <rect x="90" y="128" width="20" height="22" rx="5" fill="${gold}"/>
      <rect x="96" y="134" width="8" height="10" rx="2" fill="${color}"/>`,
    backpack: `
      <path d="M78 46 Q78 26 100 26 Q122 26 122 46" fill="none" stroke="${d}" stroke-width="8" stroke-linecap="round"/>
      <rect x="44" y="42" width="112" height="146" rx="34" fill="${color}"/>
      <path d="M44 84 Q44 42 100 42 Q156 42 156 84 Z" fill="${d}"/>
      <rect x="62" y="112" width="76" height="58" rx="16" fill="${d}"/>
      <rect x="62" y="112" width="76" height="16" rx="8" fill="${l}" opacity=".5"/>
      <rect x="94" y="94" width="12" height="20" rx="4" fill="${gold}"/>`,
    clutch: `
      <rect x="22" y="70" width="156" height="92" rx="14" fill="${color}"/>
      <path d="M22 84 Q22 70 36 70 H164 Q178 70 178 84 L100 128 Z" fill="${d}"/>
      <circle cx="100" cy="122" r="9" fill="${gold}"/>
      <circle cx="100" cy="122" r="4" fill="${shade(gold, -0.15)}"/>
      <path d="M36 150 H90" stroke="${l}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`,
  };
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
    <ellipse cx="100" cy="192" rx="66" ry="6" fill="rgba(0,0,0,.08)"/>${shapes[type]}</svg>`;
}

// ---------- product data ----------
const BG = ["#f6e4dc", "#efe6d8", "#e6ece3", "#e9e4ef", "#f3ead6", "#e3eaf0"];
const products = [
  { id: 1, name: "모나 숄더백", cat: "shoulder", price: 89000, was: 109000, colors: ["#c98a6b", "#2f2a28", "#e8d6c0"], label: "BEST" },
  { id: 2, name: "데이지 토트백", cat: "tote", price: 72000, colors: ["#e8b4a8", "#8a9a7b", "#f1e6d4"], label: "NEW" },
  { id: 3, name: "루미 크로스백", cat: "cross", price: 64000, colors: ["#b5524a", "#e6c79c", "#3d4a5c"] },
  { id: 4, name: "포레스트 백팩", cat: "backpack", price: 98000, colors: ["#6f8263", "#a9876b", "#454040"], label: "BEST" },
  { id: 5, name: "시엘 클러치", cat: "clutch", price: 52000, colors: ["#c7b8dd", "#f2c6c2", "#d9b56b"] },
  { id: 6, name: "마로 빅 토트", cat: "tote", price: 94000, was: 118000, colors: ["#8b5e47", "#d8c3a5", "#2f2a28"] },
  { id: 7, name: "코코 호보백", cat: "shoulder", price: 79000, colors: ["#e4a37f", "#f3ead6", "#7b8fa3"], label: "NEW" },
  { id: 8, name: "피치 미니 크로스", cat: "cross", price: 48000, colors: ["#f2a58e", "#bfd4c3", "#f5d47a"] },
  { id: 9, name: "어반 데일리 백팩", cat: "backpack", price: 86000, colors: ["#3d4a5c", "#c9b8a3", "#a35d50"] },
  { id: 10, name: "로즈 이브닝 클러치", cat: "clutch", price: 58000, colors: ["#b5524a", "#2f2a28", "#e8d6c0"], label: "NEW" },
  { id: 11, name: "버터 캔버스 토트", cat: "tote", price: 45000, colors: ["#f3d98b", "#e8b4a8", "#a7bfd6"] },
  { id: 12, name: "베이직 버킷백", cat: "shoulder", price: 68000, colors: ["#5b3f35", "#c98a6b", "#9aa58a"] },
];
const catName = { tote: "토트백", shoulder: "숄더백", cross: "크로스백", backpack: "백팩", clutch: "클러치" };
const won = (n) => "₩" + n.toLocaleString("ko-KR");
const picked = {}; // product id -> chosen color index

// ---------- state ----------
const cart = JSON.parse(localStorage.getItem("bagnote-cart") || "[]");
const wish = new Set(JSON.parse(localStorage.getItem("bagnote-wish") || "[]"));
const save = () => {
  localStorage.setItem("bagnote-cart", JSON.stringify(cart));
  localStorage.setItem("bagnote-wish", JSON.stringify([...wish]));
};

// ---------- render: hero / story / new ----------
document.getElementById("heroBag").innerHTML = bagSVG("shoulder", "#c98a6b");
document.getElementById("storyBag").innerHTML = bagSVG("tote", "#b5524a");

const newPicks = [
  { p: products[6], bg: "#f6dccf", copy: "부드러운 곡선의 호보 실루엣" },
  { p: products[1], bg: "#e6ece3", copy: "A4가 쏙 들어가는 데일리 토트" },
  { p: products[4], bg: "#e9e4ef", copy: "특별한 날을 위한 미니 클러치" },
];
document.getElementById("newGrid").innerHTML = newPicks
  .map(({ p, bg, copy }) => `
    <a class="new-card" href="#shop" data-cat="${p.cat}" style="background:${bg}">
      <div class="art">${bagSVG(p.cat, p.colors[0])}</div>
      <div class="info"><small>NEW · ${catName[p.cat]}</small><h3>${p.name}</h3><p>${copy}</p></div>
    </a>`)
  .join("");
document.querySelectorAll(".new-card").forEach((el) =>
  el.addEventListener("click", () => setFilter(el.dataset.cat))
);

// ---------- render: product grid ----------
const grid = document.getElementById("productGrid");
let currentCat = "all";

function renderGrid() {
  const list = products.filter((p) => currentCat === "all" || p.cat === currentCat);
  grid.innerHTML = list
    .map((p, i) => {
      const ci = picked[p.id] || 0;
      return `
      <article class="card" style="animation-delay:${i * 50}ms">
        <div class="card-img" style="background:${BG[p.id % BG.length]}">
          ${p.label ? `<span class="card-label">${p.label}</span>` : ""}
          <button class="wish" data-wish="${p.id}" aria-label="찜하기">${wish.has(p.id) ? "♥" : "♡"}</button>
          ${bagSVG(p.cat, p.colors[ci])}
          <button class="add" data-add="${p.id}">장바구니 담기</button>
        </div>
        <h3>${p.name}</h3>
        <div class="meta">
          <span class="price">${won(p.price)}${p.was ? `<s>${won(p.was)}</s>` : ""}</span>
          <div class="swatches">
            ${p.colors.map((c, k) => `<span class="swatch ${k === ci ? "on" : ""}" style="background:${c}" data-swatch="${p.id}:${k}" title="색상 ${k + 1}"></span>`).join("")}
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function setFilter(cat) {
  currentCat = cat;
  document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === cat));
  renderGrid();
}
document.getElementById("filters").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (chip) setFilter(chip.dataset.cat);
});

grid.addEventListener("click", (e) => {
  const t = e.target;
  if (t.dataset.swatch) {
    const [id, k] = t.dataset.swatch.split(":").map(Number);
    picked[id] = k;
    const card = t.closest(".card");
    const p = products.find((x) => x.id === id);
    card.querySelector(".card-img svg").outerHTML = bagSVG(p.cat, p.colors[k]);
    card.querySelectorAll(".swatch").forEach((s, j) => s.classList.toggle("on", j === k));
  } else if (t.dataset.wish) {
    const id = Number(t.dataset.wish);
    wish.has(id) ? wish.delete(id) : wish.add(id);
    t.textContent = wish.has(id) ? "♥" : "♡";
    toast(wish.has(id) ? "찜 목록에 담았어요 ♥" : "찜 목록에서 뺐어요");
    updateCounts();
  } else if (t.dataset.add) {
    addToCart(Number(t.dataset.add));
  }
});

// ---------- cart ----------
function addToCart(id) {
  const ci = picked[id] || 0;
  const item = cart.find((x) => x.id === id && x.ci === ci);
  item ? item.qty++ : cart.push({ id, ci, qty: 1 });
  const p = products.find((x) => x.id === id);
  toast(`${p.name}을(를) 장바구니에 담았어요`);
  updateCounts(true);
  renderCart();
}

function renderCart() {
  const box = document.getElementById("cartItems");
  if (!cart.length) {
    box.innerHTML = `<div class="empty">👜<br/>장바구니가 비어 있어요</div>`;
  } else {
    box.innerHTML = cart
      .map((it, idx) => {
        const p = products.find((x) => x.id === it.id);
        return `
        <div class="cart-item">
          <div class="cart-thumb" style="background:${BG[p.id % BG.length]}">${bagSVG(p.cat, p.colors[it.ci])}</div>
          <div class="cart-info">
            <b>${p.name}</b><small>${won(p.price)}</small>
            <div class="qty">
              <button data-dec="${idx}" aria-label="수량 줄이기">−</button><span>${it.qty}</span><button data-inc="${idx}" aria-label="수량 늘리기">+</button>
            </div>
          </div>
          <button class="remove" data-rm="${idx}">삭제</button>
        </div>`;
      })
      .join("");
  }
  const total = cart.reduce((s, it) => s + products.find((x) => x.id === it.id).price * it.qty, 0);
  document.getElementById("cartTotal").textContent = won(total);
  save();
}

document.getElementById("cartItems").addEventListener("click", (e) => {
  const d = e.target.dataset;
  if (d.inc) cart[d.inc].qty++;
  else if (d.dec) { cart[d.dec].qty--; if (cart[d.dec].qty < 1) cart.splice(d.dec, 1); }
  else if (d.rm) cart.splice(d.rm, 1);
  else return;
  renderCart();
  updateCounts();
});

function updateCounts(bump) {
  const n = cart.reduce((s, it) => s + it.qty, 0);
  const badge = document.getElementById("cartCount");
  badge.textContent = n;
  if (bump) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
  document.getElementById("wishCount").textContent = wish.size;
  save();
}

const openCart = () => document.body.classList.add("open");
const closeCart = () => document.body.classList.remove("open");
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("overlay").addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => e.key === "Escape" && closeCart());
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return toast("장바구니에 가방을 담아주세요");
  toast("주문 기능은 데모예요. 곧 만나요! 🎁");
});
document.getElementById("wishBtn").addEventListener("click", () =>
  toast(wish.size ? `찜한 가방이 ${wish.size}개 있어요 ♥` : "아직 찜한 가방이 없어요")
);

// ---------- newsletter & toast ----------
document.getElementById("newsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  toast("구독해 주셔서 감사해요! 💌");
});

let toastTimer;
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

// ---------- init ----------
renderGrid();
renderCart();
updateCounts();
