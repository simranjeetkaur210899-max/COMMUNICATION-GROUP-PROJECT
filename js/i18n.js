/* =========================================================
   i18n.js — English / Arabic switch
   Any element with data-i18n="key" is translated.
   English text is read from the page, so only Arabic is stored here.
   (Covers navigation, headings and buttons. Ask a native speaker to review.)
   ========================================================= */

const AR = {
  "skip": "تخطَّ إلى المحتوى",
  "nav.home": "الرئيسية", "nav.menu": "القائمة", "nav.build": "اصنعها بنفسك", "nav.deals": "العروض",
  "nav.rewards": "المكافآت", "nav.catering": "الحفلات", "nav.gift": "بطاقات الهدايا", "nav.about": "من نحن",
  "nav.contact": "تواصل معنا", "nav.order": "طلبي",
  "top.address": "620 شارع ديفي، فانكوفر",
  "foot.aboutText": "مخبز عائلي حلال من بلاد الشام في شارع ديفي. مناقيش طازجة كل يوم.",
  "foot.visit": "زورونا", "foot.explore": "استكشف", "foot.follow": "تابعونا واطلبوا",
  "home.eyebrow": "حلال · مشروع عائلي · مخبوز طازجاً كل يوم",
  "home.title": "طازجة من الصاج، بطعم البيت",
  "home.sub": "عجينة مفرودة باليد، زعتر بري وجبنة ذائبة — مناقيش شامية نخبزها كل صباح في شارع ديفي.",
  "btn.menu": "تصفّح القائمة", "btn.build": "اصنعها بنفسك", "btn.fullMenu": "القائمة كاملة ←",
  "home.favEyebrow": "الأكثر طلباً", "home.favTitle": "ابدأ بالأطباق الكلاسيكية",
  "home.wayEyebrow": "جديد على موقعنا", "home.wayTitle": "اطلب على طريقتك",
  "home.storyEyebrow": "قصتنا", "home.storyTitle": "أكل بسيط، مصنوع بحب", "btn.story": "اقرأ قصتنا",
  "home.ovenTitle": "من فرننا",
  "home.moreTitle": "مناسبة خاصة أو هدية؟",
  "menu.title": "قائمتنا", "build.title": "اصنع منقوشتك بنفسك", "deals.title": "العروض",
  "rewards.title": "مكافآت مناقيش", "cart.title": "طلبك", "about.title": "قصتنا",
  "contact.title": "ساعات العمل والموقع", "catering.title": "خدمة الحفلات والمناسبات", "gift.title": "بطاقات الهدايا",
  "build.add": "أضف إلى الطلب", "cart.place": "أرسل الطلب (تجريبي)",
  "catering.send": "أرسل طلب الحفلة", "gift.add": "أضف البطاقة إلى الطلب"
};

const Lang = {
  get() { return Store.get("mh_lang", "en"); },
  set(l) { Store.set("mh_lang", l); this.apply(); },
  t(en, ar) { return this.get() === "ar" ? ar : en; },
  apply() {
    const ar = this.get() === "ar";
    document.documentElement.lang = ar ? "ar" : "en";
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.textContent;
      el.textContent = ar && AR[el.dataset.i18n] ? AR[el.dataset.i18n] : el.dataset.en;
    });
    document.querySelectorAll(".lang-toggle").forEach(b => {
      b.textContent = ar ? "English" : "عربي";
      b.setAttribute("aria-label", ar ? "Switch to English" : "التبديل إلى العربية");
    });
    if (typeof showStatus === "function") showStatus();
  }
};

document.addEventListener("click", e => {
  if (e.target.closest(".lang-toggle")) Lang.set(Lang.get() === "ar" ? "en" : "ar");
});
document.addEventListener("DOMContentLoaded", () => Lang.apply());
