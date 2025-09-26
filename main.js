
// Update year
document.addEventListener("DOMContentLoaded", () => {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});

// Mobile menu (very simple overlay)
function toggleMobile(){
  const existing = document.getElementById('mobileMenu');
  if(existing){ existing.remove(); return; }
  const nav = document.createElement('div');
  nav.id = 'mobileMenu';
  nav.style.position = 'fixed';
  nav.style.inset = '64px 12px 12px 12px';
  nav.style.background = 'rgba(11,23,43,.98)';
  nav.style.border = '1px solid rgba(255,255,255,.08)';
  nav.style.borderRadius = '16px';
  nav.style.padding = '16px';
  nav.style.boxShadow = '0 10px 30px rgba(2, 8, 23, .45)';
  nav.innerHTML = `
    <a href="about.html" class="sheet-link">About</a>
    <a href="products.html" class="sheet-link">Products</a>
    <a href="offers.html" class="sheet-link">Offers</a>
    <a href="branches.html" class="sheet-link">Branches</a>
    <a href="contact.html" class="sheet-link">Contact</a>
  `;
  document.body.appendChild(nav);
  nav.querySelectorAll('a').forEach(a=> a.onclick = ()=> nav.remove());
  const style = document.createElement('style');
  style.textContent = `.sheet-link{display:block;padding:14px;border-radius:12px;color:#e5e7eb} .sheet-link:hover{background:rgba(255,255,255,.06)}`;
  document.head.appendChild(style);
}

// Simple i18n (English/Arabic) for key texts
const i18n = {
  en: {
    nav_about: "About",
    nav_products: "Products",
    nav_offers: "Offers",
    nav_branches: "Branches",
    nav_contact: "Contact",
    home_kicker: "Electronics & Home Appliances • Oman",
    home_h1: "Multi‑Outlet Retailer & Wholesaler — Best Value, Genuine Brands, Trusted Service.",
    home_lead: "We serve customers across Oman with 8+ branches. ACs, refrigerators, washing machines, TVs, small appliances, and more — with installation and after‑sales support.",
    home_cta_contact: "Contact Sales",
    home_cta_whatsapp: "WhatsApp",
    home_stat_branches: "Branches",
    home_stat_trusted: "Trusted Retailer",
    home_stat_brands: "Authorized Brands",
    brands_h2: "Our Brands",
    brands_lead: "We stock and source a wide range of genuine products.",
    promo_why_h3: "Why Choose Katco?",
    promo_why_1: "Authorized dealer for top brands",
    promo_why_2: "Competitive pricing and seasonal promotions",
    promo_why_3: "Professional installation & after‑sales service",
    promo_why_4: "Bulk supply for projects and ministries",
    about_h1: "About Us",
    about_lead: "We are a customer‑first electronics & appliances retailer headquartered in Muscat, serving daily shoppers and bulk buyers with delivery, installation, and warranty support.",
    about_mission_h2: "Our Mission",
    about_mission_p: "Provide genuine products, fair prices, and reliable service to families and businesses across Oman.",
    about_history_h2: "Our Story",
    about_history_p: "Since 2018, Katco has grown to 8+ branches, becoming a trusted name for home appliances and electronics.",
    about_facts_h3: "Quick Facts",
    about_facts_1: "8+ branches across Oman",
    about_facts_2: "20+ authorized brands",
    about_facts_3: "Retail & wholesale",
    products_h1: "Products",
    products_lead: "Browse our core categories. Contact us for the latest offers and stock.",
    prod_ac_h3: "Air Conditioners",
    prod_ac_p: "Split, window & portable units. Supply, installation, and maintenance.",
    prod_large_h3: "Large Appliances",
    prod_large_p: "Refrigerators, washing machines, cookers, chest freezers — retail & wholesale.",
    prod_tvsmall_h3: "TVs & Small Appliances",
    prod_tvsmall_p: "LED TVs, vacuum cleaners, kettles, fans, irons, and more — warranty‑backed.",
    offers_h1: "Offers",
    offers_lead: "Latest promotions and seasonal deals. Visit any branch or message us on WhatsApp.",
    offer_sample_h3: "GREE 5% VAT‑Free",
    offer_sample_p: "Limited‑time offer on select GREE split ACs. Terms apply.",
    offer_sample_cta: "Get Quote",
    offer_two_h3: "BOSS Freezer Bundle",
    offer_two_p: "Bundle discounts for project buyers and ministries.",
    offer_two_cta: "Ask Sales",
    branches_h1: "Branches",
    branches_lead: "Visit any branch or message us on WhatsApp for quick assistance.",
    contact_h1: "Contact Us",
    contact_lead: "For inquiries and quotations, use the form or message us on WhatsApp.",
    contact_name: "Your Name",
    contact_phone: "Phone / WhatsApp",
    contact_email: "Email",
    contact_message: "Message",
    contact_send: "Send Inquiry",
    contact_whatsapp: "Chat on WhatsApp",
  },
  ar: {
    nav_about: "من نحن",
    nav_products: "المنتجات",
    nav_offers: "العروض",
    nav_branches: "الفروع",
    nav_contact: "اتصل بنا",
    home_kicker: "الأجهزة الإلكترونية والمنزلية • عُمان",
    home_h1: "شركة بيع بالتجزئة والجملة — أفضل الأسعار، علامات أصلية، خدمة موثوقة.",
    home_lead: "نخدم عملاءنا في أنحاء عُمان عبر أكثر من 8 فروع. مكيفات، ثلاجات، غسالات، تلفزيونات، وأجهزة صغيرة مع التركيب وخدمة ما بعد البيع.",
    home_cta_contact: "تواصل مع المبيعات",
    home_cta_whatsapp: "واتساب",
    home_stat_branches: "فروع",
    home_stat_trusted: "متجر موثوق",
    home_stat_brands: "علامات معتمدة",
    brands_h2: "علاماتنا التجارية",
    brands_lead: "نوفر مجموعة واسعة من المنتجات الأصلية.",
    promo_why_h3: "لماذا كاتكو؟",
    promo_why_1: "وكيل معتمد لأفضل العلامات",
    promo_why_2: "أسعار تنافسية وعروض موسمية",
    promo_why_3: "تركيب وخدمة ما بعد البيع",
    promo_why_4: "توريد كميات للمشاريع والوزارات",
    about_h1: "من نحن",
    about_lead: "نحن متجر إلكترونيات وأجهزة منزلية يركز على العميل، مقره مسقط، ونخدم الأفراد والشركات مع التوصيل والتركيب والضمان.",
    about_mission_h2: "رسالتنا",
    about_mission_p: "تقديم منتجات أصلية وأسعار عادلة وخدمة موثوقة للعائلات والأعمال في عُمان.",
    about_history_h2: "قصتنا",
    about_history_p: "منذ 2018 نمونا إلى أكثر من 8 فروع وأصبحنا اسمًا موثوقًا.",
    about_facts_h3: "حقائق سريعة",
    about_facts_1: "أكثر من 8 فروع",
    about_facts_2: "أكثر من 20 علامة معتمدة",
    about_facts_3: "تجزئة وجملة",
    products_h1: "المنتجات",
    products_lead: "تصفح الفئات الأساسية. تواصل معنا لمعرفة العروض والمخزون.",
    prod_ac_h3: "مكيفات هواء",
    prod_ac_p: "سبليت، شباك ومتنقل. توريد وتركيب وصيانة.",
    prod_large_h3: "الأجهزة الكبيرة",
    prod_large_p: "ثلاجات، غسالات، أفران، فريزرات — بيع بالجملة والتجزئة.",
    prod_tvsmall_h3: "تلفزيونات وأجهزة صغيرة",
    prod_tvsmall_p: "شاشات LED، مكانس، غلايات، مراوح، مكواة وغير ذلك — مع الضمان.",
    offers_h1: "العروض",
    offers_lead: "أحدث العروض الموسمية. زر أقرب فرع أو راسلنا على واتساب.",
    offer_sample_h3: "عروض GREE بدون ضريبة 5٪",
    offer_sample_p: "لفترة محدودة على مكيفات سبليت مختارة. تطبق الشروط.",
    offer_sample_cta: "احصل على عرض سعر",
    offer_two_h3: "حزمة فريزر BOSS",
    offer_two_p: "خصومات للحزم للمشاريع والوزارات.",
    offer_two_cta: "اسأل المبيعات",
    branches_h1: "الفروع",
    branches_lead: "زر أي فرع أو راسلنا على واتساب للمساعدة السريعة.",
    contact_h1: "اتصل بنا",
    contact_lead: "للاستفسارات والعروض السعرية استخدم النموذج أو راسلنا على واتساب.",
    contact_name: "الاسم",
    contact_phone: "الهاتف / واتساب",
    contact_email: "البريد الإلكتروني",
    contact_message: "الرسالة",
    contact_send: "أرسل الطلب",
    contact_whatsapp: "الدردشة على واتساب",
  }
};

function setLang(lang){
  localStorage.setItem("katco_lang", lang);
  applyLang(lang);
}

function applyLang(lang){
  const dir = (lang === "ar") ? "rtl" : "ltr";
  document.documentElement.dir = dir;
  const sel = document.getElementById("langSwitcher");
  if (sel) sel.value = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const dict = i18n[lang] || i18n.en;
    if (dict[key]) el.textContent = dict[key];
  });
}

(function initLang(){
  const saved = localStorage.getItem("katco_lang") || "en";
  applyLang(saved);
})();

// Contact form handler (mailto fallback)
const form = document.getElementById("contactForm");
if(form){
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (document.getElementById('name')||{}).value || "";
    const phone = (document.getElementById('phone')||{}).value || "";
    const email = (document.getElementById('email')||{}).value || "";
    const msg = (document.getElementById('message')||{}).value || "";
    const subject = encodeURIComponent(`Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${msg}`);
    window.location.href = `mailto:sales@yourdomain.com?subject=${subject}&body=${body}`;
  });
}
