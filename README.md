# Manoush'eh Website Redesign (HTML5 · CSS · JavaScript)

Open `index.html` in a browser. All images are original SVG artwork in the `images/` folder, so they work offline (only the Google Fonts need internet).

## Pages (all linked through the top navigation)
| Page | File | What it shows |
|---|---|---|
| Home | index.html | Hero, open/closed status, favourites, feature links, deal of the day, story, photo gallery |
| Menu | menu.html | Full menu from manousheh.ca, category filters, search, vegetarian filter, Add buttons |
| Build Your Own | build.html | Base, dough, toppings and extras with a live price, topping dots on the picture, quantity |
| Deals | deals.html | Pick a deal card → its code is saved and applied in the cart automatically (no typing). Today's deal first, other days locked, lunch combo, sharing combos |
| Rewards | rewards.html | Points balance, progress bar, redeem rewards, points history |
| Cart | cart.html | Edit quantities, promo codes, GST, points to earn, pickup form, order confirmation |
| Catering | catering.html | Guest counter + quick picks, package cards, add-ons, pickup/delivery, live quote, request form |
| Gift Cards | gift-card.html | Amount chips or custom amount, 3 designs, live card preview, add to cart |
| About | about.html | Story, values |
| Contact | contact.html | Hours (today highlighted), map, phone/email, contact form with validation |

## Files
- `css/style.css` — all styles, responsive (mobile menu below 900px)
- `js/data.js` — menu, hours, deals, promo codes, rewards, builder options, image links
- `js/main.js` — shared code: localStorage helpers, cart, points, nav, open/closed status, toast
- `js/pages.js` — code for each page (runs based on `<body data-page="...">`), incl. the home slideshow
- `js/i18n.js` — English / Arabic switch (button in the header). Any element with `data-i18n="key"` gets the Arabic text from the `AR` list and the page flips right-to-left. Menu items stay in English. Have a native speaker check the Arabic.

## Images (original, made for this project)
- `images/logo.svg` — round badge logo; `images/logo-mark.svg` — small icon / favicon
- `images/food-*.svg` — 28 food illustrations (top-down, on a tatreez cloth, linen or slate); `PIC` in `js/data.js` says which item uses which
- `images/scene-*.svg` — table spread, saj oven, za'atar, storefront, dough (hero slideshow and page headers)

## How auto-applied deals work
1. `deals.html` → "Use this deal" calls `Deal.apply(code)` (in `main.js`), which saves the code in localStorage (`mh_promo`).
2. Menu / build / home show a green "Deal applied" bar.
3. `cart.html` reads `Deal.code()` and calculates the discount — the customer never types a code (typing still works too).

## Demo promo codes
- `WELCOME10` — 10% off
- `LUNCH5` — $5 off orders of $25+
- Daily codes: WRAPMON, ZAATARTUE, DIPTHU, SWEETFRI, COMBOSAT, SUNDAY2X (only on their own day)

## Easy-to-use touches
- Home slideshow: auto-plays every 5 s, pauses on hover, arrows / dots / ← → keys
- "Added to order" message has a **View order →** link
- Live prices on the builder, catering quote and gift card preview, plus a sticky price bar on phones
- Gift cards don't get discounts or points (handled in the cart)

## Notes
- Cart, deals and points are saved with localStorage — a real version would need customer accounts and a secure server.
- Deals, builder topping prices and rewards are made up for the project. Menu items, prices, hours and contact info come from manousheh.ca.
