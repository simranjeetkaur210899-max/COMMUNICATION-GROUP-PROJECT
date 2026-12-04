/* =========================================================
   data.js — shared data for the Manoush'eh redesign
   Photos are linked from the original site (manousheh.ca),
   so an internet connection is needed to see them.
   ========================================================= */

/* All artwork is original SVG made for this project (images/ folder). */
const IMG = {
  logo: "images/logo.svg",
  mark: "images/logo-mark.svg",
  saj: "images/scene-saj.svg",
  table: "images/scene-table.svg",
  shop: "images/scene-shop.svg",
  zaatarScene: "images/scene-zaatar.svg",
  dough: "images/scene-dough.svg",
  special: "images/food-special.svg",
  breakfast: "images/food-breakfast.svg",
  combo: "images/food-combo.svg",
  pies: "images/food-pies.svg",
  hummus: "images/food-hummus.svg",
  soup: "images/food-soup.svg"
};

/* Which illustration each menu item uses (images/food-NAME.svg) */
const PIC = {
  "zaatar": "zaatar", "zaatar-cheese": "zaatar-cheese", "cheese": "cheese", "cheese-sham": "cheese", "sealed-cheese": "cheese",
  "labaneh": "labneh", "lahm": "meat", "lahm-cheese": "meat", "sfiha": "meat", "special": "special", "burger": "kafta",
  "spicy-chicken": "chicken", "kafta": "kafta", "soujouk": "soujouk", "muhamara-ch": "cheese", "falafel-m": "falafel",
  "sbanekh": "spinach", "kabab-wrap": "wrap", "chicken-wrap": "wrap", "hummus": "hummus", "mutabal": "mutabal",
  "muhamara": "muhamara", "labneh-plate": "labneh-plate", "lentil-soup": "soup", "knafeh": "knafeh", "knafeh-large": "knafeh",
  "nutella": "sweet", "baklava": "baklava", "spinach-dozen": "pies", "cheese-dozen": "cheese-pies", "meat-dozen": "meat-pies",
  "kibbeh": "kibbeh", "plates-combo": "combo", "mix-combo": "combo", "breakfast-35": "breakfast", "breakfast-46": "breakfast",
  "pies-combo": "meat-pies", "mix-10": "combo", "ayran": "ayran", "lunch-combo": "soup"
};

/* Restaurant info (from manousheh.ca) */
const INFO = {
  address: "620 Davie Street, Vancouver, BC V6B 2G5",
  phone: "(604) 440-4402",
  phoneLink: "+16044404402",
  email: "manoushehbc@gmail.com",
  instagram: "https://www.instagram.com/manoushehbc/",
  facebook: "https://www.facebook.com/manoushehbc/",
  doordash: "https://www.doordash.com/store/manoush'eh-lebanese-vancouver-23923962/687446/",
  ubereats: "https://www.ubereats.com/ca/store/manousheh/hDZszCSvQyu-kJGM8e8A2w"
};

/* Opening hours — index = JavaScript getDay() (0 = Sunday) */
const HOURS = [
  { day: "Sunday",    open: 11, close: 15 },
  { day: "Monday",    open: 11, close: 21 },
  { day: "Tuesday",   open: 11, close: 21 },
  { day: "Wednesday", open: null, close: null },   // closed
  { day: "Thursday",  open: 11, close: 21 },
  { day: "Friday",    open: 11, close: 21 },
  { day: "Saturday",  open: 11, close: 22 }
];

const CATEGORIES = ["Manousheh", "Wraps", "Plates & Dips", "Soup", "Sweets", "Frozen Pies", "Combos", "Drinks"];

/* Menu — names and prices from manousheh.ca ("from" = starting price).
   Descriptions are written for this student project. */
const MENU = [
  { id: "zaatar",       name: "Za'atar Manousheh",          cat: "Manousheh", price: 9.99,  from: true, tag: "VG", desc: "The classic: wild thyme, sesame and olive oil on fresh-baked dough." },
  { id: "zaatar-cheese",name: "Za'atar & Cheese Manousheh", cat: "Manousheh", price: 12.49, from: true, tag: "V",  desc: "Half herby za'atar, half melted cheese — the best of both." },
  { id: "cheese",       name: "Cheese Manousheh",           cat: "Manousheh", price: 13.99, from: true, tag: "V",  desc: "A blend of stretchy cheeses baked until golden." },
  { id: "cheese-sham",  name: "Cheese Sham Style",          cat: "Manousheh", price: 15.99, tag: "V",  desc: "Damascus-style cheese manousheh, folded and crisp." },
  { id: "sealed-cheese",name: "Sealed Cheese Style",        cat: "Manousheh", price: 11.99, tag: "",   desc: "Cheese sealed inside the dough and baked." },
  { id: "labaneh",      name: "Labaneh Manousheh",          cat: "Manousheh", price: 12.49, tag: "V", desc: "Tangy labneh with fresh vegetables and mint." },
  { id: "lahm",         name: "Lahm Be Ajeen",              cat: "Manousheh", price: 12.99, tag: "",   desc: "Thin dough topped with spiced ground meat, tomato and onion." },
  { id: "lahm-cheese",  name: "Lahm Be Ajeen & Cheese",     cat: "Manousheh", price: 13.99, tag: "",   desc: "Spiced meat topping finished with melted cheese." },
  { id: "sfiha",        name: "Sfiha Manousheh",            cat: "Manousheh", price: 11.99, tag: "",   desc: "Open-faced meat pie in the Levantine style." },
  { id: "special",      name: "Manousheh Special",          cat: "Manousheh", price: 18.99, tag: "",   desc: "The house favourite, loaded with toppings." },
  { id: "burger",       name: "Burger Manousheh",           cat: "Manousheh", price: 17.49, tag: "",   desc: "A burger-inspired manousheh with beef and cheese." },
  { id: "spicy-chicken",name: "Spicy Chicken Manousheh",    cat: "Manousheh", price: 17.49, tag: "",   desc: "Spiced chicken, peppers and garlic sauce." },
  { id: "kafta",        name: "Kafta Manousheh",            cat: "Manousheh", price: 16.49, tag: "",   desc: "Grilled kafta with parsley and onion." },
  { id: "soujouk",      name: "Soujouk Spicy Beef Pie",     cat: "Manousheh", price: 17.49, tag: "",   desc: "Spicy soujouk sausage with cheese." },
  { id: "muhamara-ch",  name: "Muhamara & Cheese Manousheh",cat: "Manousheh", price: 13.99, tag: "V",  desc: "Roasted red pepper and walnut spread with cheese." },
  { id: "falafel-m",    name: "Falafel Manousheh",          cat: "Manousheh", price: 11.99, tag: "VG", desc: "Crispy falafel, tahini and pickles." },
  { id: "sbanekh",      name: "Sbanekh Pie",                cat: "Manousheh", price: 11.99, tag: "VG", desc: "Spinach, onion and sumac in a baked pie." },
  { id: "kabab-wrap",   name: "Kabab Wrap",                 cat: "Wraps",     price: 13.99, tag: "",   desc: "Grilled kabab wrapped with vegetables and sauce." },
  { id: "chicken-wrap", name: "Chicken Wrap",               cat: "Wraps",     price: 16.99, tag: "",   desc: "Marinated chicken, garlic sauce and pickles." },
  { id: "hummus",       name: "Hummus",                     cat: "Plates & Dips", price: 12.49, from: true, tag: "VG", desc: "Smooth chickpea and tahini dip with olive oil." },
  { id: "mutabal",      name: "Mutabal Baba Ghanoug",       cat: "Plates & Dips", price: 11.99, from: true, tag: "VG", desc: "Smoky roasted eggplant dip." },
  { id: "muhamara",     name: "Muhamara",                   cat: "Plates & Dips", price: 12.99, tag: "V",  desc: "Red pepper, walnut and pomegranate spread." },
  { id: "labneh-plate", name: "Labneh Plate",               cat: "Plates & Dips", price: 14.99, tag: "V",  desc: "Creamy Mediterranean labneh with olive oil." },
  { id: "lentil-soup",  name: "Lentil Soup",                cat: "Soup",      price: 8.99,  tag: "",   desc: "Warm red lentil soup with lemon." },
  { id: "knafeh",       name: "Knafeh Plate",               cat: "Sweets",    price: 13.99, tag: "",   desc: "Warm cheese pastry soaked in syrup." },
  { id: "knafeh-large", name: "Knafeh Plate (Large)",       cat: "Sweets",    price: 43.99, tag: "",   desc: "A large tray for sharing." },
  { id: "nutella",      name: "Nutella Manousheh",          cat: "Sweets",    price: 11.49, tag: "",   desc: "Nutella and banana on warm dough." },
  { id: "baklava",      name: "Baklava",                    cat: "Sweets",    price: 49.99, tag: "",   desc: "Layers of filo, nuts and syrup." },
  { id: "spinach-dozen",name: "Spinach Pie (dozen)",        cat: "Frozen Pies", price: 23.99, tag: "V", desc: "Twelve frozen pies to bake at home." },
  { id: "cheese-dozen", name: "Cheese Pie (dozen)",         cat: "Frozen Pies", price: 23.99, tag: "V", desc: "Twelve frozen cheese pies." },
  { id: "meat-dozen",   name: "Meat Pie (dozen)",           cat: "Frozen Pies", price: 23.99, tag: "",  desc: "Twelve frozen meat pies." },
  { id: "kibbeh",       name: "Kibbeh (per kilo)",          cat: "Frozen Pies", price: 30.00, tag: "",  desc: "Frozen kibbeh, sold by the kilo." },
  { id: "plates-combo", name: "Plates Lovers Combo",        cat: "Combos",    price: 39.99, tag: "",   desc: "A spread of dips and plates to share." },
  { id: "mix-combo",    name: "Mix Combo (2–4 people)",     cat: "Combos",    price: 45.99, tag: "",   desc: "A mix of favourites for a small group." },
  { id: "breakfast-35", name: "Breakfast Combo (3–5 people)", cat: "Combos",  price: 65.00, tag: "",   desc: "A Levantine breakfast for the table." },
  { id: "breakfast-46", name: "Breakfast Combo (4–6 people)", cat: "Combos",  price: 89.99, tag: "",   desc: "A bigger breakfast spread." },
  { id: "pies-combo",   name: "Mix Pies & Kibbeh Combo",    cat: "Combos",    price: 89.99, tag: "",   desc: "Assorted pies with kibbeh." },
  { id: "mix-10",       name: "10 Mix Manousheh (10–12 people)", cat: "Combos", price: 135.00, tag: "", desc: "Ten manousheh for a crowd." },
  { id: "ayran",        name: "Laban Ayran",                cat: "Drinks",    price: 4.99,  tag: "",   desc: "Chilled salted yogurt drink." }
];

/* ----- Demo data for the project features (not real offers) ----- */

/* Deal of the day — index = getDay(). Each comes with a promo code. */
const DAILY_DEALS = [
  { code: "SUNDAY2X",  title: "Double-points Sunday", text: "Earn 2 points for every dollar spent today.", type: "points", value: 2, pic: "breakfast", link: "menu.html" },
  { code: "WRAPMON",   title: "Wrap Monday",          text: "15% off every wrap.",                     type: "category", cat: "Wraps", value: 15, pic: "wrap", link: "menu.html#wraps" },
  { code: "ZAATARTUE", title: "Za'atar Tuesday",      text: "20% off all manousheh.",                  type: "category", cat: "Manousheh", value: 20, pic: "zaatar", link: "menu.html#manousheh" },
  null, // Wednesday — closed
  { code: "DIPTHU",    title: "Dip Thursday",         text: "15% off plates & dips.",                  type: "category", cat: "Plates & Dips", value: 15, pic: "hummus", link: "menu.html#plates-dips" },
  { code: "SWEETFRI",  title: "Sweet Friday",         text: "20% off sweets.",                         type: "category", cat: "Sweets", value: 20, pic: "knafeh", link: "menu.html#sweets" },
  { code: "COMBOSAT",  title: "Share Saturday",       text: "10% off all combos.",                     type: "category", cat: "Combos", value: 10, pic: "combo", link: "menu.html#combos" }
];

/* Promo codes that work any day */
const PROMO_CODES = {
  WELCOME10: { type: "percent", value: 10, label: "10% off your order", title: "Welcome deal", pic: "zaatar-cheese", link: "menu.html" },
  LUNCH5:    { type: "amount",  value: 5, min: 25, label: "$5 off orders of $25 or more", title: "Office lunch", pic: "special", link: "menu.html" }
};

/* Lunch combo */
const LUNCH_COMBO = {
  id: "lunch-combo", name: "Lunch Combo", cat: "Combos", price: 16.99,
  desc: "Za'atar & cheese manousheh + lentil soup + laban ayran (regular price $26.47)."
};

/* Rewards catalogue */
const POINTS_PER_DOLLAR = 1;
const REWARDS = [
  { id: "r-zaatar",  name: "Free Za'atar Manousheh", cost: 100, cat: "Manousheh" },
  { id: "r-knafeh",  name: "Free Knafeh Plate",      cost: 150, cat: "Sweets" },
  { id: "r-special", name: "Free Manousheh Special", cost: 250, cat: "Manousheh" }
];

/* Build-your-own options (demo prices) */
const BUILDER = {
  bases: [
    { id: "zaatar",  name: "Za'atar & olive oil", price: 9.99 },
    { id: "half",    name: "Half za'atar, half cheese", price: 12.49 },
    { id: "cheese",  name: "Cheese blend", price: 13.99 },
    { id: "labneh",  name: "Labneh", price: 12.49 }
  ],
  doughs: [
    { id: "classic", name: "Classic saj", price: 0 },
    { id: "thick",   name: "Thick & fluffy", price: 1.00 },
    { id: "wheat",   name: "Whole wheat", price: 1.50 }
  ],
  toppings: [
    { id: "tomato",   name: "Tomato",        price: 0.75, veg: true },
    { id: "cucumber", name: "Cucumber",      price: 0.75, veg: true },
    { id: "olives",   name: "Olives",        price: 1.00, veg: true },
    { id: "mint",     name: "Fresh mint",    price: 0.50, veg: true },
    { id: "onion",    name: "Onion",         price: 0.50, veg: true },
    { id: "peppers",  name: "Peppers",       price: 0.75, veg: true },
    { id: "halloumi", name: "Halloumi",      price: 3.00, veg: true },
    { id: "egg",      name: "Egg",           price: 2.00, veg: true },
    { id: "soujouk",  name: "Soujouk",       price: 3.50, veg: false },
    { id: "chicken",  name: "Spicy chicken", price: 4.00, veg: false }
  ],
  extras: [
    { id: "x-cheese",  name: "Extra cheese",   price: 2.50 },
    { id: "x-hummus",  name: "Side of hummus", price: 3.99 },
    { id: "x-garlic",  name: "Garlic sauce",   price: 0.99 },
    { id: "x-ayran",   name: "Laban ayran",    price: 4.99 }
  ]
};

/* Hero slideshow (home page) */
const SLIDES = [
  { img: "hero1", alt: "Fresh manousheh at Manoush'eh" },
  { img: "hummus", alt: "Manoush'eh dishes" },
  { img: "breakfast", alt: "Breakfast at Manoush'eh in Vancouver" },
  { img: "pies", alt: "Food from Manoush'eh" }
];

/* Gift card designs (drawn with CSS) */
const GIFT_DESIGNS = [
  { id: "zaatar", name: "Za'atar green" },
  { id: "sumac",  name: "Sumac red" },
  { id: "oven",   name: "Oven gold" }
];
const GIFT_AMOUNTS = [25, 50, 75, 100];

/* Catering (estimate uses the real combo prices from MENU) */
const CATERING_MIN_GUESTS = 8;
const CATERING_DELIVERY_FEE = 15; // demo value

/* ----- Catering (demo) — packages use real combo prices from manousheh.ca ----- */
const CATERING = {
  packages: [
    { id: "breakfast", pic: "breakfast", name: "Breakfast spread", item: "Breakfast Combo (4–6 people)", price: 89.99, serves: 5,
      text: "Manousheh, dips, labneh and veggies — a full Levantine breakfast." },
    { id: "party", pic: "special", name: "Manousheh party", item: "10 Mix Manousheh (10–12 people)", price: 135.00, serves: 11,
      text: "Ten mixed manousheh cut for sharing. Great for the office." },
    { id: "pies", pic: "meat-pies", name: "Pies & kibbeh", item: "Mix Pies & Kibbeh Combo", price: 89.99, serves: 6,
      text: "Spinach, cheese and meat pies with kibbeh. Easy finger food." },
    { id: "plates", pic: "hummus", name: "Plates lovers", item: "Plates Lovers Combo", price: 39.99, serves: 3,
      text: "Hummus, mutabal, muhamara and fresh bread." }
  ],
  addons: [
    { id: "knafeh", name: "Knafeh tray (serves ~8)", price: 43.99, per: 8 },
    { id: "baklava", name: "Baklava box (serves ~12)", price: 49.99, per: 12 },
    { id: "ayran", name: "Laban ayran for everyone", price: 4.99, per: 1 }
  ],
  deliveryFee: 15
};

/* ----- Gift cards (demo) ----- */
const GIFT = {
  amounts: [25, 50, 75, 100],
  designs: [
    { id: "zaatar", name: "Za'atar green", bg: "linear-gradient(135deg,#22391e,#4f7a3a)" },
    { id: "sumac",  name: "Sumac red",     bg: "linear-gradient(135deg,#8e2420,#d1513f)" },
    { id: "oven",   name: "Oven gold",     bg: "linear-gradient(135deg,#b8741c,#f0b552)" }
  ]
};
