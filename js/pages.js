/* =========================================================
   pages.js — code for individual pages.
   Each block only runs when its page is open
   (checked with <body data-page="...">).
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  const run = { home, menu, build, deals, rewards, cart, contact, catering, gift }[page];
  if (run) run();
});

/* Deal of the day helper */
function todaysDeal() { return DAILY_DEALS[new Date().getDay()]; }

function renderDealBanner(el) {
  if (!el) return;
  el.onclick = e => {
    const b = e.target.closest("[data-quick-deal]");
    if (!b) return;
    Deal.apply(b.dataset.quickDeal);
    toast(`${Deal.info(b.dataset.quickDeal).title} applied`, true);
    renderDealBanner(el);
  };
  const d = todaysDeal();
  el.innerHTML = d
    ? `<p class="eyebrow">Today's deal</p><h3>${d.title}</h3><p>${d.text}</p>
       <button class="btn" data-quick-deal="${d.code}">${Deal.code() === d.code ? "✓ Applied" : "Use this deal"}</button>`
    : `<p class="eyebrow">Today's deal</p><h3>We're closed on Wednesdays</h3><p>See you tomorrow — the oven is resting.</p>`;
}

/* ================= HOME ================= */
function home() {
  const picks = ["zaatar-cheese", "special", "chicken-wrap", "knafeh"];
  $("#favourites").innerHTML = picks.map(id => menuCard(MENU.find(m => m.id === id))).join("");
  renderDealBanner($("#deal-banner"));
  $("#points-teaser").textContent = Points.balance();
  slideshow();
}

/* Hero slideshow: fades every 5 seconds, pauses on hover, arrows + dots + keyboard */
function slideshow() {
  const slides = $$(".hero .slide");
  const dotsBox = $(".slide-dots");
  if (!slides.length) return;
  let i = 0, timer;
  dotsBox.innerHTML = slides.map((_, n) => `<button aria-label="Show photo ${n + 1}"></button>`).join("");
  const dots = $$("button", dotsBox);

  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === i));
    dots.forEach((d, k) => d.setAttribute("aria-current", k === i));
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = () => { if (!reduce) { clearInterval(timer); timer = setInterval(() => show(i + 1), 5000); } };
  const stop = () => clearInterval(timer);

  dots.forEach((d, k) => d.addEventListener("click", () => { show(k); start(); }));
  $(".slide-prev").addEventListener("click", () => { show(i - 1); start(); });
  $(".slide-next").addEventListener("click", () => { show(i + 1); start(); });
  const hero = $(".hero");
  hero.addEventListener("mouseenter", stop);
  hero.addEventListener("mouseleave", start);
  document.addEventListener("keydown", e => {
    if (e.target.matches("input, textarea, select")) return;
    if (e.key === "ArrowRight") { show(i + 1); start(); }
    if (e.key === "ArrowLeft") { show(i - 1); start(); }
  });
  show(0); start();
}

/* ================= MENU ================= */
function menu() {
  const grid = $("#menu-grid");
  const chips = $("#category-chips");
  const search = $("#menu-search");
  const dietBox = $("#veg-only");
  const slug = c => c.replace(/\W+/g, "-").toLowerCase();
  let current = CATEGORIES.find(c => "#" + slug(c) === location.hash) || "All";

  chips.innerHTML = ["All", ...CATEGORIES]
    .map(c => `<button class="chip" data-cat="${c}" aria-pressed="${c === current}">${c}</button>`).join("");

  function draw() {
    const q = search.value.trim().toLowerCase();
    const list = MENU.filter(m =>
      (current === "All" || m.cat === current) &&
      (!dietBox.checked || m.tag) &&
      (m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q))
    );
    if (!list.length) {
      grid.innerHTML = `<p class="empty">Nothing matches “${escapeHTML(search.value)}”. Try another word.</p>`;
      return;
    }
    // group results under category headings
    const cats = current === "All" ? CATEGORIES : [current];
    grid.innerHTML = cats.map(c => {
      const items = list.filter(m => m.cat === c);
      if (!items.length) return "";
      return `<section class="menu-group" id="${c.replace(/\W+/g, "-").toLowerCase()}">
                <h2>${c}</h2><div class="grid">${items.map(menuCard).join("")}</div>
              </section>`;
    }).join("");
  }

  chips.addEventListener("click", e => {
    const b = e.target.closest(".chip");
    if (!b) return;
    current = b.dataset.cat;
    $$(".chip", chips).forEach(c => c.setAttribute("aria-pressed", c === b));
    draw();
  });
  search.addEventListener("input", draw);
  dietBox.addEventListener("change", draw);
  draw();
}

/* ================= BUILD YOUR OWN ================= */
function build() {
  const form = $("#builder");
  const optionRow = (group, type, o, checked) => `
    <label class="option">
      <input type="${type}" name="${group}" value="${o.id}" ${checked ? "checked" : ""}>
      <span>${o.name}</span><span class="opt-price">${o.price ? "+" + money(o.price) : "incl."}</span>
    </label>`;

  $("#opt-base").innerHTML = BUILDER.bases.map((o, i) => optionRow("base", "radio", { ...o, price: o.price }, i === 0)).join("");
  $("#opt-dough").innerHTML = BUILDER.doughs.map((o, i) => optionRow("dough", "radio", o, i === 0)).join("");
  $("#opt-toppings").innerHTML = BUILDER.toppings.map(o => optionRow("topping", "checkbox", o)).join("");
  $("#opt-extras").innerHTML = BUILDER.extras.map(o => optionRow("extra", "checkbox", o)).join("");

  // base prices are shown as the starting price, not "+"
  $$("#opt-base .opt-price").forEach((el, i) => (el.textContent = money(BUILDER.bases[i].price)));

  const find = (list, id) => list.find(o => o.id === id);

  function current() {
    const data = new FormData(form);
    const base = find(BUILDER.bases, data.get("base"));
    const dough = find(BUILDER.doughs, data.get("dough"));
    const tops = data.getAll("topping").map(id => find(BUILDER.toppings, id));
    const extras = data.getAll("extra").map(id => find(BUILDER.extras, id));
    const qty = Math.max(1, Math.min(20, parseInt($("#qty").value) || 1));
    const each = base.price + dough.price + [...tops, ...extras].reduce((s, o) => s + o.price, 0);
    return { base, dough, tops, extras, qty, each, total: each * qty };
  }

  function update() {
    const c = current();
    $("#live-price").textContent = money(c.total);
    $("#bar-price").textContent = money(c.total);
    $("#live-each").textContent = c.qty > 1 ? `${money(c.each)} each × ${c.qty}` : "for one manousheh";
    const lines = [
      [c.base.name, c.base.price],
      [c.dough.name + " dough", c.dough.price],
      ...c.tops.map(t => [t.name, t.price]),
      ...c.extras.map(x => [x.name, x.price])
    ];
    $("#live-list").innerHTML = lines.map(([n, p]) => `<li><span>${n}</span><span>${p ? money(p) : "—"}</span></li>`).join("");
    // little topping dots on the picture
    $("#topping-dots").innerHTML = c.tops.map((t, i) =>
      `<span class="dot dot-${t.id}" style="--a:${i * 37}deg;--r:${28 + (i % 3) * 9}%"></span>`).join("");
    const veg = c.tops.every(t => t.veg);
    $("#live-veg").textContent = veg ? "Vegetarian" : "Contains meat";
  }

  form.addEventListener("change", update);
  $("#qty").addEventListener("input", update);
  $("#qty-minus").addEventListener("click", () => { $("#qty").value = Math.max(1, (+$("#qty").value || 1) - 1); update(); });
  $("#qty-plus").addEventListener("click", () => { $("#qty").value = Math.min(20, (+$("#qty").value || 1) + 1); update(); });
  $("#reset-build").addEventListener("click", () => { form.reset(); $("#qty").value = 1; update(); });

  $("#add-build").addEventListener("click", () => {
    const c = current();
    const details = [c.base.name, c.dough.name, ...c.tops.map(t => t.name), ...c.extras.map(x => x.name)].join(", ");
    Cart.add({ id: "custom", name: "Build-your-own manousheh", price: +c.each.toFixed(2), cat: "Manousheh", details }, c.qty);
  });

  update();
}

/* ================= DEALS ================= */
/* Pick a deal card → its code is saved and the cart applies it automatically. */
function deals() {
  const today = new Date().getDay();
  const order = [today, ...[1, 2, 3, 4, 5, 6, 0].filter(d => d !== today)]; // today's deal first
  const cards = [
    ...order.filter(i => DAILY_DEALS[i]).map(i => ({ ...DAILY_DEALS[i], day: i })),
    ...Object.entries(PROMO_CODES).map(([code, p]) => ({ code, title: p.title, text: p.label, pic: p.pic, link: p.link, day: null }))
  ];

  function badge(c) {
    if (c.day === null) return `<span class="pill any">Any day</span>`;
    if (c.day === today) return `<span class="pill today">Today only</span>`;
    return `<span class="pill later">${HOURS[c.day].day}s</span>`;
  }

  function draw() {
    const active = Deal.code();
    $("#deal-cards").innerHTML = cards.map(c => {
      const usable = Deal.usableToday(c.code);
      const on = active === c.code;
      return `
      <article class="deal-card ${on ? "selected" : ""} ${usable ? "" : "locked"}">
        <div class="deal-img"><img src="images/food-${c.pic}.svg" alt="" loading="lazy">${badge(c)}</div>
        <div class="deal-body">
          <h3>${c.title}</h3>
          <p>${c.text}</p>
          <p class="deal-code">Code <span class="code">${c.code}</span> — applied for you</p>
          ${usable
            ? `<button class="btn ${on ? "btn-done" : ""}" data-deal="${c.code}" aria-pressed="${on}">${on ? "✓ Applied" : "Use this deal"}</button>`
            : `<button class="btn" disabled>Available on ${HOURS[c.day].day}</button>`}
        </div>
      </article>`;
    }).join("");

    const d = active && Deal.info(active);
    const bar = $("#active-deal");
    if (d) {
      const ok = Deal.usableToday(active);
      bar.className = "active-deal " + (ok ? "ok" : "warn");
      bar.innerHTML = `
        <div><p class="eyebrow">${ok ? "Your deal" : "This deal isn't valid today"}</p>
          <h3>${escapeHTML(d.title)}</h3><p>${escapeHTML(d.text)} It will be applied at checkout automatically.</p></div>
        <div class="btn-row">
          <a class="btn btn-gold" href="${d.link || "menu.html"}">Start ordering →</a>
          <a class="btn btn-ghost" href="cart.html">Go to checkout</a>
          <button class="link-btn" id="clear-deal">Remove deal</button>
        </div>`;
      $("#clear-deal").addEventListener("click", () => { Deal.clear(); toast("Deal removed"); draw(); });
    } else {
      bar.className = "active-deal empty";
      bar.innerHTML = `<div><h3>Choose a deal below</h3><p>Tap “Use this deal” — no code to type. One deal per order.</p></div>`;
    }
  }

  $("#deal-cards").addEventListener("click", e => {
    const b = e.target.closest("[data-deal]");
    if (!b) return;
    if (Deal.code() === b.dataset.deal) { Deal.clear(); toast("Deal removed"); }
    else { Deal.apply(b.dataset.deal); toast(`${Deal.info(b.dataset.deal).title} applied`, true); }
    draw();
    $("#active-deal").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // lunch combo note
  const h = new Date().getHours();
  $("#lunch-note").textContent = h >= 11 && h < 14 ? "Available right now (11am–2pm)." : "Served 11am–2pm. You can add it now for this demo.";
  $("#combo-grid").innerHTML = MENU.filter(m => m.cat === "Combos").map(menuCard).join("");

  draw();
}

/* ================= REWARDS ================= */
function rewards() {
  // welcome bonus the first time someone opens this page
  if (!Store.get("mh_welcome", false)) {
    Points.add(20, "Welcome bonus");
    Store.set("mh_welcome", true);
  }

  function draw() {
    const bal = Points.balance();
    $("#balance").textContent = bal;
    const next = REWARDS.find(r => r.cost > bal) || REWARDS[REWARDS.length - 1];
    const pct = Math.min(100, Math.round((bal / next.cost) * 100));
    $("#progress-bar").style.width = pct + "%";
    $("#progress").setAttribute("aria-valuenow", pct);
    $("#progress-text").textContent = bal >= next.cost
      ? `You can redeem every reward. Enjoy!`
      : `${next.cost - bal} points to go until your ${next.name.replace("Free ", "free ")}.`;

    $("#reward-list").innerHTML = REWARDS.map(r => `
      <li class="reward ${bal >= r.cost ? "ready" : ""}">
        <div><strong>${r.name}</strong><span>${r.cost} points</span></div>
        <button class="btn btn-small" data-redeem="${r.id}" ${bal >= r.cost ? "" : "disabled"}>
          ${bal >= r.cost ? "Redeem" : "Locked"}
        </button>
      </li>`).join("");

    const log = Points.history();
    $("#history").innerHTML = log.length
      ? log.map(l => `<tr><td>${l.date}</td><td>${escapeHTML(l.note)}</td><td class="num ${l.amount < 0 ? "neg" : ""}">${l.amount > 0 ? "+" : ""}${l.amount}</td></tr>`).join("")
      : `<tr><td colspan="3" class="empty">No activity yet.</td></tr>`;
    updateBadge();
  }

  $("#reward-list").addEventListener("click", e => {
    const b = e.target.closest("[data-redeem]");
    if (!b) return;
    const r = REWARDS.find(x => x.id === b.dataset.redeem);
    if (Points.spend(r.cost, "Redeemed: " + r.name)) {
      Cart.add({ id: r.id, name: r.name, price: 0, cat: r.cat, reward: r.cost });
      draw();
    }
  });

  $("#reset-points").addEventListener("click", () => {
    Store.set("mh_points", 0);
    Store.set("mh_points_log", []);
    Store.set("mh_welcome", false);
    toast("Demo points reset");
    draw();
  });

  draw();
}

/* ================= CART / CHECKOUT ================= */
function cart() {
  let promo = Deal.code(); // set on the Deals page — applied automatically

  /* Work out the discount for a code. Returns { amount, multiplier, message, ok } */
  function evaluate(code, items, subtotal) {
    if (!code) return { amount: 0, multiplier: 1, ok: false };
    const deal = todaysDeal();
    if (deal && deal.code === code) {
      if (deal.type === "points") return { amount: 0, multiplier: deal.value, ok: true, message: deal.text };
      const catTotal = items.filter(i => i.cat === deal.cat).reduce((s, i) => s + i.price * i.qty, 0);
      if (!catTotal) return { amount: 0, multiplier: 1, ok: false, message: `${code} applies to ${deal.cat} — add some to your order.` };
      return { amount: catTotal * deal.value / 100, multiplier: 1, ok: true, message: deal.text };
    }
    if (DAILY_DEALS.some(d => d && d.code === code)) {
      return { amount: 0, multiplier: 1, ok: false, message: `${code} only works on its own day. Check the Deals page.` };
    }
    const p = PROMO_CODES[code];
    if (!p) return { amount: 0, multiplier: 1, ok: false, message: "That code isn't valid." };
    if (p.min && subtotal < p.min) return { amount: 0, multiplier: 1, ok: false, message: `Spend ${money(p.min)} or more to use ${code}.` };
    const amount = p.type === "percent" ? subtotal * p.value / 100 : Math.min(p.value, subtotal);
    return { amount, multiplier: 1, ok: true, message: p.label };
  }

  function totals() {
    const items = Cart.items();
    const subtotal = Cart.subtotal();
    // gift cards don't get discounts, GST or points
    const giftTotal = items.filter(i => i.cat === "Gift Card").reduce((s, i) => s + i.price * i.qty, 0);
    const food = subtotal - giftTotal;
    const d = evaluate(promo, items, food);
    const foodAfter = Math.max(0, food - d.amount);
    const gst = foodAfter * 0.05;
    const total = foodAfter + gst + giftTotal;
    const points = Math.floor(foodAfter * POINTS_PER_DOLLAR) * d.multiplier;
    return { items, subtotal, d, gst, total, points };
  }

  function draw() {
    const t = totals();
    const list = $("#cart-items");
    $("#cart-empty").hidden = t.items.length > 0;
    $("#checkout-area").hidden = t.items.length === 0;

    list.innerHTML = t.items.map(i => `
      <li class="line">
        <div class="line-info">
          <strong>${escapeHTML(i.name)}</strong>
          ${i.details ? `<small>${escapeHTML(i.details)}</small>` : ""}
          ${i.reward ? `<small class="reward-tag">Reward · ${i.reward} points</small>` : ""}
        </div>
        <div class="qty">
          <button aria-label="Fewer" data-dec="${escapeHTML(i.key)}" ${i.reward ? "disabled" : ""}>−</button>
          <span>${i.qty}</span>
          <button aria-label="More" data-inc="${escapeHTML(i.key)}" ${i.reward ? "disabled" : ""}>+</button>
        </div>
        <span class="num">${i.price ? money(i.price * i.qty) : "Free"}</span>
        <button class="link-btn" data-remove="${escapeHTML(i.key)}">Remove</button>
      </li>`).join("");

    $("#sum-sub").textContent = money(t.subtotal);
    $("#sum-disc").textContent = t.d.amount ? "−" + money(t.d.amount) : "$0.00";
    $("#sum-gst").textContent = money(t.gst);
    $("#sum-total").textContent = money(t.total);
    $("#sum-points").textContent = `+${t.points} points${t.d.multiplier > 1 ? " (double!)" : ""}`;

    const msg = $("#promo-msg");
    msg.textContent = promo ? (t.d.ok ? `✓ ${promo}: ${t.d.message}` : t.d.message) : "";
    msg.className = "promo-msg " + (promo ? (t.d.ok ? "ok" : "bad") : "");
    $("#remove-promo").hidden = !promo;
  }

  $("#cart-items").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    const items = Cart.items();
    const key = b.dataset.inc || b.dataset.dec || b.dataset.remove;
    const it = items.find(i => i.key === key);
    if (b.dataset.inc) Cart.setQty(key, it.qty + 1);
    if (b.dataset.dec) Cart.setQty(key, it.qty - 1);
    if (b.dataset.remove) Cart.remove(key);
    draw();
  });

  $("#promo-form").addEventListener("submit", e => {
    e.preventDefault();
    const code = $("#promo-input").value.trim().toUpperCase();
    if (!code) return;
    promo = code;
    Deal.apply(promo);
    $("#promo-input").value = "";
    draw();
  });
  $("#remove-promo").addEventListener("click", () => { promo = null; Deal.clear(); draw(); });

  // pickup times: next 15-minute slots
  const sel = $("#pickup");
  const now = new Date();
  now.setMinutes(Math.ceil(now.getMinutes() / 15) * 15 + 20, 0, 0);
  for (let i = 0; i < 12; i++) {
    const t = new Date(now.getTime() + i * 15 * 60000);
    sel.add(new Option(t.toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit" })));
  }

  $("#checkout-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#cust-name");
    const phone = $("#cust-phone");
    let ok = true;
    [name, phone].forEach(f => f.classList.remove("invalid"));
    if (name.value.trim().length < 2) { name.classList.add("invalid"); ok = false; }
    if (!/^[\d\s()+-]{10,}$/.test(phone.value.trim())) { phone.classList.add("invalid"); ok = false; }
    $("#form-error").hidden = ok;
    if (!ok) return;

    const t = totals();
    Points.add(t.points, `Order ${money(t.total)}`);
    const orderNo = "MH" + Math.floor(1000 + Math.random() * 9000);
    $("#confirm").innerHTML = `
      <h2>Thanks, ${escapeHTML(name.value.trim())}!</h2>
      <p>Order <strong>${orderNo}</strong> will be ready for pickup at <strong>${sel.value}</strong>
         at 620 Davie Street. Total ${money(t.total)}.</p>
      <p>You earned <strong>${t.points} points</strong>. <a href="rewards.html">See your rewards →</a></p>
      <p class="note">This is a class demo — no real order was sent and no payment was taken.</p>`;
    $("#confirm").hidden = false;
    Cart.clear();
    promo = null; Deal.clear();
    draw();
    $("#cart-empty").hidden = true;
    $("#confirm").scrollIntoView({ behavior: "smooth" });
  });

  draw();
}

/* ================= CONTACT ================= */
function contact() {
  const today = new Date().getDay();
  const order = [1, 2, 3, 4, 5, 6, 0];
  $("#hours-table").innerHTML = order.map(i => {
    const h = HOURS[i];
    return `<tr class="${i === today ? "today" : ""}"><th scope="row">${h.day}</th>
      <td class="num">${h.open === null ? "Closed" : formatHour(h.open) + " – " + formatHour(h.close)}</td></tr>`;
  }).join("");

  $("#contact-form").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target;
    let ok = true;
    $$("input, textarea, select", f).forEach(el => {
      const valid = el.checkValidity();
      el.classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    const out = $("#contact-result");
    out.hidden = false;
    out.className = ok ? "form-result ok" : "form-result bad";
    out.textContent = ok
      ? `Thanks, ${f.name.value.trim()}! (Demo) In the live site this message would be emailed to ${INFO.email}.`
      : "Please fill in the highlighted fields.";
    if (ok) f.reset();
  });
}


/* ================= CATERING ================= */
function catering() {
  const form = $("#catering-form");
  const pk = CATERING.packages;

  $("#cat-packages").innerHTML = pk.map((p, n) => `
    <label class="pkg">
      <input type="radio" name="package" value="${p.id}" ${n === 0 ? "checked" : ""}>
      <img src="images/food-${p.pic}.svg" alt="" loading="lazy">
      <span class="pkg-body">
        <strong>${p.name}</strong>
        <small>${p.text}</small>
        <span class="price">${money(p.price)} <small>· serves ~${p.serves}</small></span>
      </span>
    </label>`).join("");

  $("#cat-addons").innerHTML = CATERING.addons.map(a => `
    <label class="option"><input type="checkbox" name="addon" value="${a.id}">
      <span>${a.name}</span><span class="opt-price">${money(a.price)}${a.per === 1 ? " each" : ""}</span></label>`).join("");

  // earliest date: 2 days from today (local time)
  const d = new Date(); d.setDate(d.getDate() + 2);
  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  $("#cat-date").min = iso; $("#cat-date").value = iso;

  const guests = $("#cat-guests");
  const clamp = v => Math.max(2, Math.min(150, parseInt(v) || 2));
  $$("[data-guests]").forEach(b => b.addEventListener("click", () => {
    guests.value = clamp(+guests.value + +b.dataset.guests); update();
  }));
  $$("[data-preset]").forEach(b => b.addEventListener("click", () => { guests.value = b.dataset.preset; update(); }));

  function quote() {
    const g = clamp(guests.value);
    const p = pk.find(x => x.id === new FormData(form).get("package"));
    const qty = Math.ceil(g / p.serves);
    const lines = [[`${qty} × ${p.item}`, qty * p.price]];
    new FormData(form).getAll("addon").forEach(id => {
      const a = CATERING.addons.find(x => x.id === id);
      const n = Math.ceil(g / a.per);
      lines.push([`${n} × ${a.name.replace(/ \(.*\)| for everyone/, "")}`, n * a.price]);
    });
    if (form.method_choice.value === "delivery") lines.push(["Delivery (downtown)", CATERING.deliveryFee]);
    const sub = lines.reduce((s, l) => s + l[1], 0);
    return { g, p, lines, sub, gst: sub * 0.05, total: sub * 1.05 };
  }

  function update() {
    const q = quote();
    guests.value = q.g;
    $("#q-guests").textContent = `${q.g} guests`;
    $("#q-lines").innerHTML = q.lines.map(([n, v]) => `<li><span>${escapeHTML(n)}</span><span class="num">${money(v)}</span></li>`).join("");
    $("#q-gst").textContent = money(q.gst);
    $("#q-total").textContent = money(q.total);
    $("#bar-quote").textContent = money(q.total);
    $("#q-per").textContent = `about ${money(q.total / q.g)} per person`;
  }
  form.addEventListener("input", update);
  form.addEventListener("change", update);

  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    $$("input[required], select[required]", form).forEach(el => {
      el.classList.toggle("invalid", !el.checkValidity());
      if (!el.checkValidity()) ok = false;
    });
    const out = $("#cat-result");
    out.hidden = false;
    if (!ok) { out.className = "form-result bad"; out.textContent = "Please fill in the highlighted fields."; return; }
    const q = quote();
    out.className = "form-result ok";
    out.innerHTML = `<strong>Request sent! (demo)</strong><br>${escapeHTML(form.cname.value)}, we'll confirm your
      ${escapeHTML(q.p.name.toLowerCase())} for ${q.g} guests on ${escapeHTML($("#cat-date").value)} within 24 hours.
      Estimated total ${money(q.total)}.`;
  });

  update();
}

/* ================= GIFT CARDS ================= */
function gift() {
  let amount = 50, design = GIFT.designs[0];

  $("#gift-amounts").innerHTML = GIFT.amounts.map(a =>
    `<button type="button" class="chip" data-amount="${a}" aria-pressed="${a === amount}">$${a}</button>`).join("");
  $("#gift-designs").innerHTML = GIFT.designs.map((d, n) =>
    `<button type="button" class="swatch" data-design="${d.id}" style="background:${d.bg}" aria-label="${d.name}" aria-pressed="${n === 0}"></button>`).join("");

  const custom = $("#gift-custom");
  const msg = $("#gift-msg");

  function draw() {
    $("#card-preview").style.background = design.bg;
    $("#cp-amount").textContent = "$" + amount;
    $("#cp-to").textContent = $("#gift-to").value.trim() || "Someone special";
    $("#cp-from").textContent = $("#gift-from").value.trim() || "You";
    $("#cp-msg").textContent = msg.value.trim() || "Enjoy something warm from the saj!";
    $("#msg-count").textContent = `${msg.value.length}/120`;
    $("#gift-add").textContent = `Add $${amount} gift card to order`;
  }

  $("#gift-amounts").addEventListener("click", e => {
    const b = e.target.closest("[data-amount]"); if (!b) return;
    amount = +b.dataset.amount; custom.value = "";
    $$("[data-amount]").forEach(x => x.setAttribute("aria-pressed", x === b));
    draw();
  });
  custom.addEventListener("input", () => {
    const v = Math.round(+custom.value);
    if (v >= 10 && v <= 500) {
      amount = v;
      $$("[data-amount]").forEach(x => x.setAttribute("aria-pressed", false));
      custom.classList.remove("invalid");
    } else if (custom.value) custom.classList.add("invalid");
    draw();
  });
  $("#gift-designs").addEventListener("click", e => {
    const b = e.target.closest("[data-design]"); if (!b) return;
    design = GIFT.designs.find(d => d.id === b.dataset.design);
    $$("[data-design]").forEach(x => x.setAttribute("aria-pressed", x === b));
    draw();
  });
  $("#gift-form").addEventListener("input", draw);

  $("#gift-add").addEventListener("click", () => {
    const to = $("#gift-to").value.trim() || "Someone special";
    const from = $("#gift-from").value.trim() || "You";
    Cart.add({ id: "giftcard", name: `Gift card $${amount}`, price: amount, cat: "Gift Card",
               details: `To ${to} from ${from} · ${design.name}` });
  });

  draw();
}
