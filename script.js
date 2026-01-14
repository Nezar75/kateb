const translations = {
    ar: {
        nav_home: "الرئيسية",
        nav_about: "من نحن",
        nav_products: "منتجاتنا",
        nav_branches: "فروعنا",
        nav_contact: "اتصل بنا",
        hero_title: "حيث تتحوّل الخيوط إلى فن والمساحات إلى حكاية",
        hero_subtitle: "الكاتب للسجاد والمفروشات .. قصة سجاد",
        hero_btn: "اكتشف مجموعتنا",
        about_title: "عن الكاتب",
        about_text: "شركة الكاتب للسجاد والمفروشات هي شركة رائدة في صناعة وتجارة السجاد والمفروشات. نحن نهتم بتقديم منتجات عالية الجودة وتصاميم راقية تلبي تطلعات العملاء وتضفي لمسة من الأناقة والرفاهية على المساحات الداخلية. تأسست شركة الكاتب قبل أكثر من عقد من الزمان، ومنذ ذلك الحين، ونحن نعكس الحرفية والتراث العريق.",

        products_title: "منتجاتنا",
        prod_carpets: "سجاد فاخر",
        prod_carpets_desc: "تشكيلة واسعة من أرقى أنواع السجاد.",
        prod_moquette: "موكيت",
        prod_moquette_desc: "تغطية شاملة ومريحة لجميع الأرضيات.",
        prod_parquet: "باركيه نايلون",
        prod_parquet_desc: "مظهر خشبي أنيق مع متانة عالية.",
        prod_grass: "عشب صناعي",
        prod_grass_desc: "لمسة طبيعية خضراء تدوم طويلاً.",

        branches_title: "فروعنا",
        branch_zawia: "فرع الزاوية",
        branch_zawia_addr: "مدينة الزاوية، الطريق الساحلي، شرق الإشارة الضوئية عمر المختار 500 متر.",
        branch_sabratha: "فرع صبراتة (أبو زبيدة)",
        branch_sabratha_addr: "مدينة صبراتة، الطريق الساحلي، غرب الرفاهية مول 300 متر.",
        branch_tripoli: "فرع طرابلس",
        branch_tripoli_addr: "مدينة طرابلس، عين زارة الكحيلي، بعد الدبلوماسي مول 800 متر.",
        view_map: "عرض الموقع على الخريطة",

        contact_title: "تواصل معنا",
        contact_address: "العنوان الرئيسي",
        contact_address_val: "الزاوية، الطريق الساحلي، ليبيا",
        contact_phone: "الهاتف",
        contact_email: "البريد الإلكتروني",
        footer_rights: "© 2026 الكاتب للسجاد والمفروشات. جميع الحقوق محفوظة."
    },
    en: {
        nav_home: "Home",
        nav_about: "About Us",
        nav_products: "Products",
        nav_branches: "Branches",
        nav_contact: "Contact",
        hero_title: "Luxury and Quality Telling a Story of Elegance",
        hero_subtitle: "Alkateb Carpets & Furnishings .. A touch of luxury for your home",
        hero_btn: "Discover Collection",
        about_title: "About Alkateb",
        about_text: "Alkateb Carpets and Furnishings is a leading company in the carpet and furniture industry. We are dedicated to providing high-quality products and sophisticated designs that meet customer expectations and add a touch of elegance and luxury to interior spaces. Established over a decade ago, we reflect craftsmanship and heritage in every product.",

        products_title: "Our Products",
        prod_carpets: "Luxury Carpets",
        prod_carpets_desc: "Wide range of the finest carpets.",
        prod_moquette: "Moquette",
        prod_moquette_desc: "Comprehensive and comfortable floor coverage.",
        prod_parquet: "Nylon Parquet",
        prod_parquet_desc: "Elegant wooden look with high durability.",
        prod_grass: "Artificial Grass",
        prod_grass_desc: "Long-lasting natural green touch.",

        branches_title: "Our Branches",
        branch_zawia: "Zawia Branch",
        branch_zawia_addr: "Zawia City, Coastal Road, 500m East of Omar Mukhtar traffic light.",
        branch_sabratha: "Sabratha Branch (Abu Zbida)",
        branch_sabratha_addr: "Sabratha City, Coastal Road, 300m West of Al-Rafahia Mall.",
        branch_tripoli: "Tripoli Branch",
        branch_tripoli_addr: "Tripoli, Ain Zara Al-Kahili, 800m after Diplomatic Mall.",
        view_map: "View on Map",

        contact_title: "Contact Us",
        contact_address: "Main Address",
        contact_address_val: "Zawia, Coastal Road, Libya",
        contact_phone: "Phone",
        contact_email: "Email",
        footer_rights: "© 2026 Alkateb Carpets. All rights reserved."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const langSwitchBtn = document.getElementById('lang-switch-btn');
    const htmlEl = document.documentElement;
    const bodyEl = document.body;

    // Set default language
    let currentLang = localStorage.getItem('alkateb_lang') || 'ar';
    setLanguage(currentLang);

    langSwitchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        setLanguage(currentLang);
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('nav ul');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navUl.classList.toggle('active');
        });
    }
});

function setLanguage(lang) {
    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const langBtn = document.getElementById('lang-switch-btn');

    // Save preference
    localStorage.setItem('alkateb_lang', lang);

    // Update Attributes
    htmlEl.lang = lang;
    bodyEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
    bodyEl.setAttribute('lang', lang); // Helper for some CSS

    // Update Button Text
    langBtn.textContent = lang === 'ar' ? 'English' : 'العربية';

    // Update Content
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}
