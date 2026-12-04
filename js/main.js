/* =========================================================
   main.js — shared code used on every page
   - safe localStorage helpers
   - cart + points storage
   - mobile navigation, active link, cart badge
   - open/closed status from the hours table
   - toast messages
   ========================================================= */

/* ---------- Storage (wrapped in try/catch so the site still works if storage is blocked) ---------- */
const Store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }
};

/* ---------- Helpers ---------- */
const money = n => "$" + n.toFixed(2);
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* Image for a menu item: its illustration, or a drawn tile as a fallback */
function itemImage(item) {
  if (PIC[item.id]) {
    return `<img src="images/food-${PIC[item.id]}.svg" alt="${escapeHTML(item.name)}" loading="lazy">`;
  }
  const letter = escapeHTML(item.name.charAt(0));
  return `<div class="tile-art" aria-hidden="true"><span>${letter}</span></div>`;
}

/* ---------- Cart ---------- */
const Cart = {
  items() { return Store.get("mh_cart", []); },
  save(items) { Store.set("mh_cart", items); updateBadge(); },

  /* item: { id, name, price, cat, details?, reward? } */
  add(item, qty = 1) {
    const items = this.items();
    const key = item.key || item.id + (item.details ? "|" + item.details : "");
    const found = items.find(i => i.key === key);
    if (found && !item.reward) found.qty += qty;
    else items.push({ ...item, key: key + (item.reward ? "|" + Date.now() : ""), qty });
    this.save(items);
    toast(`Added ${item.name} to your order`, true);
  },
  setQty(key, qty) {
    let items = this.items();
    const it = items.find(i => i.key === key);
    if (!it) return;
    if (qty <= 0) return this.remove(key);
    it.qty = qty;
    this.save(items);
  },
  remove(key) {
    const items = this.items();
    const it = items.find(i => i.key === key);
    if (it && it.reward) Points.add(it.reward, "Reward returned: " + it.name); // refund points
    this.save(items.filter(i => i.key !== key));
  },
  clear() { this.save([]); },
  count() { return this.items().reduce((n, i) => n + i.qty, 0); },
  subtotal() { return this.items().reduce((s, i) => s + i.price * i.qty, 0); }
};

/* ---------- Points ---------- */
const Points = {
  balance() { return Store.get("mh_points", 0); },
  history() { return Store.get("mh_points_log", []); },
  add(amount, note) {
    Store.set("mh_points", this.balance() + amount);
    const log = this.history();
    log.unshift({ date: new Date().toLocaleDateString("en-CA"), note, amount });
    Store.set("mh_points_log", log.slice(0, 30));
  },
  spend(amount, note) {
    if (this.balance() < amount) return false;
    this.add(-amount, note);
    return true;
  }
};

(function resetOnRefresh() {
  const nav = performance.getEntriesByType("navigation")[0];
  if (!nav || nav.type !== "reload") return;

  // Give back points for any rewards that were in the cart
  Cart.items().forEach(item => {
    if (item.reward) Points.add(item.reward, "Reward returned: " + item.name);
  });

  Store.set("mh_cart", []);     // empty the cart
  Store.set("mh_promo", null);  // remove the applied deal
})();

/* ---------- Header: cart badge, mobile menu, active link ---------- */
function updateBadge() {
  const n = Cart.count();
  $$(".cart-count").forEach(b => { b.textContent = n; b.hidden = n === 0; });
  $$(".points-count").forEach(b => { b.textContent = Points.balance(); });
}

function setupNav() {
  const toggle = $(".nav-toggle");
  const nav = $("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }
  const page = document.body.dataset.page;
  $$("#site-nav a").forEach(a => {
    if (a.dataset.page === page) a.setAttribute("aria-current", "page");
  });
}

/* ---------- Open / closed status ---------- */
function formatHour(h) {
  const suffix = h >= 12 ? "pm" : "am";
  const hr = h % 12 === 0 ? 12 : h % 12;
  return hr + suffix;
}

function openStatus(now = new Date()) {
  const today = HOURS[now.getDay()];
  const hour = now.getHours() + now.getMinutes() / 60;
  const t = (en, ar) => (typeof Lang !== "undefined" ? Lang.t(en, ar) : en);
  if (today.open === null) return { open: false, text: t("Closed today (Wednesday)", "مغلق اليوم (الأربعاء)") };
  if (hour >= today.open && hour < today.close) return { open: true, text: t(`Open now · until ${formatHour(today.close)}`, `مفتوح الآن · حتى ${today.close - 12} مساءً`) };
  if (hour < today.open) return { open: false, text: t(`Closed · opens ${formatHour(today.open)}`, `مغلق · نفتح ${today.open} صباحاً`) };
  return { open: false, text: t("Closed for today", "مغلق لليوم") };
}

function showStatus() {
  const s = openStatus();
  $$(".open-status").forEach(el => {
    el.textContent = s.text;
    el.classList.toggle("is-open", s.open);
  });
}

/* ---------- Toast ---------- */
function toast(msg, withLink) {
  let t = $("#toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.setAttribute("role", "status");
    document.body.appendChild(t);
    t.addEventListener("mouseenter", () => clearTimeout(toast.timer));
    t.addEventListener("mouseleave", () => { toast.timer = setTimeout(() => t.classList.remove("show"), 1500); });
  }
  t.innerHTML = escapeHTML(msg) + (withLink && document.body.dataset.page !== "cart" ? ' <a href="cart.html">View order →</a>' : "");
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), withLink ? 3500 : 2200);
}

/* ---------- Menu card (used on home + menu pages) ---------- */
function menuCard(item) {
  const tag = item.tag ? `<span class="tag" title="${item.tag === "VG" ? "Vegan" : "Vegetarian"}">${item.tag}</span>` : "";
  return `
    <article class="card">
      <div class="card-img">${itemImage(item)}</div>
      <div class="card-body">
        <h3>${escapeHTML(item.name)} ${tag}</h3>
        <p>${escapeHTML(item.desc)}</p>
        <div class="card-foot">
          <span class="price">${item.from ? "<small>from</small> " : ""}${money(item.price)}</span>
          <button class="btn btn-small" data-add="${item.id}">Add</button>
        </div>
      </div>
    </article>`;
}

/* One click handler for every "Add" button on the page */
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  const item = MENU.find(m => m.id === btn.dataset.add) || (btn.dataset.add === LUNCH_COMBO.id ? LUNCH_COMBO : null);
  if (item) Cart.add({ id: item.id, name: item.name, price: item.price, cat: item.cat });
});

/* ---------- Deals: the chosen code is saved and the cart applies it automatically ---------- */
const Deal = {
  code() { return Store.get("mh_promo", null); },
  apply(code) { Store.set("mh_promo", code); showDealStrip(); },
  clear() { Store.set("mh_promo", null); showDealStrip(); },
  /* Info about any code: { code, title, text, link, day (index or null) } */
  info(code) {
    const i = DAILY_DEALS.findIndex(d => d && d.code === code);
    if (i >= 0) return { ...DAILY_DEALS[i], day: i };
    const p = PROMO_CODES[code];
    return p ? { code, title: p.title, text: p.label, link: p.link, pic: p.pic, day: null } : null;
  },
  /* Can this deal be used right now? */
  usableToday(code) {
    const d = this.info(code);
    return !!d && (d.day === null || d.day === new Date().getDay());
  }
};

/* Slim bar under the header showing the applied deal (menu, build, home) */
function showDealStrip() {
  const old = $("#deal-strip");
  if (old) old.remove();
  const page = document.body.dataset.page;
  if (!["home", "menu", "build"].includes(page)) return;
  const code = Deal.code();
  const d = code && Deal.info(code);
  if (!d) return;
  const bar = document.createElement("div");
  bar.id = "deal-strip";
  bar.innerHTML = `<div class="wrap"><span>✓ Deal applied: <strong>${escapeHTML(d.title)}</strong> — ${escapeHTML(d.text)}</span>
    <span><a href="cart.html">Checkout</a> · <a href="deals.html">Change</a></span></div>`;
  $(".site-header").after(bar);
}

/* ---------- Start ---------- */
document.addEventListener("DOMContentLoaded", () => {
  setupNav();
  updateBadge();
  showStatus();
  showDealStrip();
  $$(".year").forEach(y => (y.textContent = new Date().getFullYear()));
});
/* ---------- Swipe between pages (phones and tablets) ----------
   Swipe LEFT  → next page     (Home → Menu → Build Your Own → … → Contact)
   Swipe RIGHT → previous page (Contact → … → Home)
---------------------------------------------------------------- */
const PAGE_ORDER = [
  "index.html", "menu.html", "build.html", "deals.html", "rewards.html",
  "catering.html", "gift-card.html", "about.html", "contact.html"
];

(function swipeNav() {
  let startX = 0, startY = 0, startTime = 0, ignore = false;

  // Which page are we on? (an empty path means index.html)
  const current = location.pathname.split("/").pop() || "index.html";
  const index = PAGE_ORDER.indexOf(current);
  if (index === -1) return; // e.g. cart.html is not in the swipe order

  document.addEventListener("touchstart", e => {
    const t = e.touches[0];
    startX = t.clientX;
    startY = t.clientY;
    startTime = Date.now();
    // Don't change page when swiping inside things that scroll sideways or take input
    ignore = !!e.target.closest(".gallery, .chips, input, textarea, select, .slide-controls");
  }, { passive: true });

  document.addEventListener("touchend", e => {
    if (ignore) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    const time = Date.now() - startTime;

    // Must be a quick, mostly sideways swipe (not a scroll)
    if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.5 || time > 600) return;

    // In Arabic (right-to-left) the directions are flipped
    const rtl = document.documentElement.dir === "rtl";
    const goNext = rtl ? dx > 0 : dx < 0;
    const target = goNext ? index + 1 : index - 1;

    if (target < 0 || target >= PAGE_ORDER.length) {
      toast(goNext ? "That's the last page" : "You're on the first page");
      return;
    }

    // Small slide-out animation, then open the next page
    document.body.classList.add(goNext ? "swipe-out-left" : "swipe-out-right");
    setTimeout(() => { location.href = PAGE_ORDER[target]; }, 180);
  }, { passive: true });
})();
