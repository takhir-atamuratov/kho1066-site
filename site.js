/* Taxi 1066 — языки сайта (uz / ru / en). Текст на странице по умолчанию — узбекский;
   data-t="ключ" — заменить содержимое, data-img="main" — скриншот на языке страницы, data-doc — ссылка на документ. */
(function () {
  var SITE = {
    phone: "1066",
    email: "",           // почта для связи; пусто — карточка почты не показывается
    company: "Taxi 1066", // юридическое название фирмы — в подвале
    play: "https://play.google.com/store/apps/details?id=uz.xm1066.client",
    docs: "https://takhir-atamuratov.github.io/offer_policy/"
  };

  var T = {
    title: {
      uz: "Taxi 1066 — Urganchda taksi | 1066 ga qo'ng'iroq qiling",
      ru: "Такси 1066 — такси в Ургенче | Звоните 1066",
      en: "Taxi 1066 — taxi in Urgench | Call 1066"
    },
    desc: {
      uz: "Taxi 1066 — Urganch va Xorazm bo'ylab qulay va ishonchli taksi. 1066 ga qo'ng'iroq qiling yoki ilovadan buyurtma bering. Kecha-kunduz ishlaymiz.",
      ru: "Такси 1066 — удобное и надёжное такси по Ургенчу и Хорезму. Звоните 1066 или заказывайте в приложении. Работаем круглосуточно.",
      en: "Taxi 1066 — convenient and reliable taxi in Urgench and Khorezm. Call 1066 or order in the app. Open 24/7."
    },
    skip: { uz: "Asosiy qismga o'tish", ru: "Перейти к содержанию", en: "Skip to content" },
    navWhy: { uz: "Afzalliklar", ru: "Преимущества", en: "Why us" },
    navHow: { uz: "Qanday ishlaydi", ru: "Как это работает", en: "How it works" },
    navApp: { uz: "Ilova", ru: "Приложение", en: "App" },
    navDrivers: { uz: "Haydovchilarga", ru: "Водителям", en: "Drivers" },
    navContact: { uz: "Aloqa", ru: "Контакты", en: "Contact" },

    heroChip: { uz: "Urganch va Xorazm bo'ylab · 24/7", ru: "Ургенч и Хорезм · 24/7", en: "Urgench and Khorezm · 24/7" },
    heroTitle: {
      uz: "Taksi kerakmi?<br><b>1066</b> ga qo'ng'iroq qiling",
      ru: "Нужно такси?<br>Звоните <b>1066</b>",
      en: "Need a taxi?<br>Call <b>1066</b>"
    },
    heroLead: {
      uz: "Operatorlarimiz kecha-kunduz qo'ng'iroqlarni qabul qiladi, eng yaqin haydovchi bir necha daqiqada yetib keladi. Yoki ilovadan buyurtma bering — narx oldindan ko'rinadi.",
      ru: "Операторы принимают звонки круглосуточно, ближайший водитель приедет через несколько минут. Или закажите в приложении — цена видна заранее.",
      en: "Our operators answer around the clock, and the nearest driver arrives in minutes. Or order in the app and see the price in advance."
    },
    callBtn: { uz: "1066 ga qo'ng'iroq", ru: "Позвонить 1066", en: "Call 1066" },
    appBtn: { uz: "Ilovani yuklab olish", ru: "Скачать приложение", en: "Get the app" },
    storeGet: { uz: "Yuklab olish", ru: "Скачать в", en: "Get it on" },
    storeSoon: { uz: "Tez kunda", ru: "Скоро", en: "Coming soon" },
    floatShort: { uz: "qisqa raqam", ru: "короткий номер", en: "short number" },
    floatDay: { uz: "kecha-kunduz", ru: "круглосуточно", en: "day and night" },

    factPhone: { uz: "Call-markaz raqami", ru: "Номер колл-центра", en: "Call center number" },
    factDay: { uz: "Har kuni, tunda ham", ru: "Каждый день, и ночью", en: "Every day, at night too" },
    factCity: { uz: "Urganch", ru: "Ургенч", en: "Urgench" },
    factRegion: { uz: "va Xorazm viloyati", ru: "и Хорезмская область", en: "and Khorezm region" },
    factTariffs: { uz: "6 ta tarif", ru: "6 тарифов", en: "6 tariffs" },
    factTariffsSub: { uz: "Ekonomdan Miniven va Laboga", ru: "От Эконома до Минивэна и Лабо", en: "From Economy to Minivan and Labo" },

    whyEyebrow: { uz: "Nega 1066", ru: "Почему 1066", en: "Why 1066" },
    whyTitle: { uz: "Har bir safar — oddiy, tez va ishonchli", ru: "Каждая поездка — просто, быстро и надёжно", en: "Every trip is simple, fast and reliable" },
    w1t: { uz: "Bitta qisqa raqam", ru: "Один короткий номер", en: "One short number" },
    w1p: { uz: "1066 ni eslab qolish oson. Operator manzilingizni yozib oladi va haydovchini darhol yuboradi.", ru: "1066 легко запомнить. Оператор запишет адрес и сразу отправит водителя.", en: "1066 is easy to remember. The operator takes your address and sends a driver right away." },
    w2t: { uz: "Tez yetib keladi", ru: "Быстрая подача", en: "Fast pickup" },
    w2p: { uz: "Buyurtma eng yaqin bo'sh haydovchiga beriladi — kutish minimal.", ru: "Заказ получает ближайший свободный водитель — ждать почти не нужно.", en: "The nearest free driver gets your order, so you barely wait." },
    w3t: { uz: "Narx oldindan ma'lum", ru: "Цена известна заранее", en: "Price known in advance" },
    w3p: { uz: "Ilovada safar narxi buyurtmadan oldin ko'rinadi. Yashirin to'lovlar yo'q.", ru: "В приложении стоимость видна до заказа. Никаких скрытых доплат.", en: "The app shows the fare before you order. No hidden charges." },
    w4t: { uz: "Mashina xaritada", ru: "Машина на карте", en: "Car on the map" },
    w4p: { uz: "Haydovchi qayerdaligini va qachon kelishini kuzatib borasiz. Yetib kelganda xabar beramiz.", ru: "Видно, где водитель и когда он приедет. Сообщим, когда машина подъедет.", en: "See where the driver is and when they arrive. We notify you when the car is there." },
    w5t: { uz: "Har safar uchun bonus", ru: "Бонусы за поездки", en: "Bonuses for trips" },
    w5p: { uz: "Ilova orqali har bir safar uchun bonus to'planadi, tarixini oylar bo'yicha ko'rasiz.", ru: "За каждую поездку через приложение начисляются бонусы, история — по месяцам.", en: "Every trip in the app earns bonuses, with a monthly history." },
    w6t: { uz: "Shaharni yaxshi biladi", ru: "Знают город", en: "Know the city" },
    w6p: { uz: "Urganch ko'chalari, mahallalari va mo'ljallari — manzilni tushuntirish oson.", ru: "Улицы, махалли и ориентиры Ургенча — адрес объяснить легко.", en: "Urgench streets, neighborhoods and landmarks — easy to explain where you are." },

    howEyebrow: { uz: "Qanday ishlaydi", ru: "Как это работает", en: "How it works" },
    howTitle: { uz: "Uch qadam — va siz yo'ldasiz", ru: "Три шага — и вы в пути", en: "Three steps and you're on your way" },
    s1t: { uz: "1066 ga qo'ng'iroq qiling", ru: "Позвоните 1066", en: "Call 1066" },
    s1p: { uz: "Yoki ilovada manzilni belgilab, tarifni tanlang. Mo'ljal aytsangiz ham yetarli.", ru: "Или отметьте адрес в приложении и выберите тариф. Достаточно назвать ориентир.", en: "Or mark the address in the app and pick a tariff. A landmark is enough." },
    s2t: { uz: "Haydovchi yo'lga chiqadi", ru: "Водитель выезжает", en: "The driver is on the way" },
    s2p: { uz: "Eng yaqin haydovchi buyurtmani qabul qiladi, mashina rusumi va raqami haqida xabar olasiz.", ru: "Ближайший водитель принимает заказ — вы узнаёте марку и номер машины.", en: "The nearest driver accepts the order, and you get the car model and plate number." },
    s3t: { uz: "Manzilga yetib boring", ru: "Доезжайте до места", en: "Arrive at your destination" },
    s3p: { uz: "Qulay safar qiling va oxirida haydovchini baholang — bu xizmatni yaxshilaydi.", ru: "Спокойная поездка, а в конце оцените водителя — это помогает нам стать лучше.", en: "Enjoy the ride and rate the driver at the end — it helps us improve." },

    appEyebrow: { uz: "Mobil ilova", ru: "Мобильное приложение", en: "Mobile app" },
    appTitle: { uz: "Taksini ilovadan chaqiring", ru: "Вызывайте такси в приложении", en: "Order a taxi in the app" },
    appLead: { uz: "Bir necha bosishda buyurtma: narxni oldindan ko'rasiz, mashinani xaritada kuzatasiz, sevimli manzillar doim qo'l ostida.", ru: "Заказ в пару касаний: цена заранее, машина на карте, любимые адреса всегда под рукой.", en: "Order in a few taps: price up front, the car on the map, favorite places always at hand." },
    a1: { uz: "Narx buyurtma berishdan oldin", ru: "Цена до заказа", en: "Price before you order" },
    a2: { uz: "Haydovchi yoshi va qo'shimcha xizmatlarni tanlash", ru: "Выбор возраста водителя и доп. услуг", en: "Choose the driver's age and extra services" },
    a3: { uz: "Bir vaqtda bir nechta buyurtma — o'zingiz va yaqinlaringiz uchun", ru: "Несколько заказов сразу — для себя и близких", en: "Several orders at once — for you and your family" },
    a4: { uz: "Bitta raqam bilan 5 tagacha telefonda", ru: "Один номер — до 5 телефонов", en: "One number on up to 5 phones" },
    a5: { uz: "O'zbek, qoraqalpoq, rus va ingliz tillarida", ru: "На узбекском, каракалпакском, русском и английском", en: "In Uzbek, Karakalpak, Russian and English" },

    drvEyebrow: { uz: "Haydovchilarga", ru: "Водителям", en: "For drivers" },
    drvTitle: { uz: "1066 bilan ishlang — buyurtmalar o'zi keladi", ru: "Работайте с 1066 — заказы приходят сами", en: "Drive with 1066 — orders come to you" },
    drvLead: { uz: "Shaxsiy avtomobilingiz bormi? Jamoamizga qo'shiling va o'zingizga qulay jadvalda ishlang.", ru: "Есть свой автомобиль? Присоединяйтесь к команде и работайте в удобном для вас графике.", en: "Have your own car? Join our team and work on your own schedule." },
    drvCall: { uz: "1066 ga qo'ng'iroq qiling", ru: "Позвоните 1066", en: "Call 1066" },
    d1t: { uz: "Doimiy buyurtmalar", ru: "Постоянные заказы", en: "Steady orders" },
    d1p: { uz: "Call-markaz va ilovadan kelgan buyurtmalar sizga avtomatik beriladi.", ru: "Заказы из колл-центра и приложения приходят вам автоматически.", en: "Orders from the call center and the app reach you automatically." },
    d2t: { uz: "Hammasi ilovada", ru: "Всё в приложении", en: "Everything in the app" },
    d2p: { uz: "Buyurtma, manzil va narx telefoningizda — qog'oz va ortiqcha qo'ng'iroqlarsiz.", ru: "Заказ, адрес и цена — у вас в телефоне, без бумажек и лишних звонков.", en: "The order, address and fare are on your phone — no paper, no extra calls." },
    d3t: { uz: "Erkin jadval", ru: "Свободный график", en: "Flexible hours" },
    d3p: { uz: "Qachon liniyaga chiqishni o'zingiz hal qilasiz.", ru: "Когда выходить на линию — решаете сами.", en: "You decide when to go online." },
    d4t: { uz: "Ochiq shartlar", ru: "Понятные условия", en: "Clear terms" },
    d4p: { uz: "Ish shartlarini operator qo'ng'iroq paytida tushuntirib beradi.", ru: "Условия работы оператор объяснит по телефону.", en: "The operator explains the terms over the phone." },

    faqEyebrow: { uz: "Savollar", ru: "Вопросы", en: "FAQ" },
    faqTitle: { uz: "Ko'p beriladigan savollar", ru: "Частые вопросы", en: "Frequently asked questions" },
    q1: { uz: "Taksini qanday chaqiraman?", ru: "Как вызвать такси?", en: "How do I order a taxi?" },
    q1a: { uz: "1066 ga qo'ng'iroq qiling va manzilni ayting yoki ilovada manzilni belgilab, «Buyurtma berish» tugmasini bosing.", ru: "Позвоните 1066 и назовите адрес или отметьте адрес в приложении и нажмите «Заказать такси».", en: "Call 1066 and tell the address, or mark it in the app and tap «Order a taxi»." },
    q2: { uz: "Call-markaz qachon ishlaydi?", ru: "Когда работает колл-центр?", en: "When is the call center open?" },
    q2a: { uz: "Har kuni, kecha-kunduz — dam olish va bayram kunlari ham.", ru: "Каждый день и круглосуточно — в выходные и праздники тоже.", en: "Every day, 24 hours — weekends and holidays too." },
    q3: { uz: "Safar narxini qanday bilaman?", ru: "Как узнать цену поездки?", en: "How do I know the fare?" },
    q3a: { uz: "Ilovada narx buyurtmadan oldin ko'rinadi. Qo'ng'iroq qilganda operator taxminiy narxni aytadi.", ru: "В приложении цена видна до заказа. По телефону оператор назовёт примерную стоимость.", en: "The app shows the fare before you order. On the phone, the operator tells you the estimate." },
    q4: { uz: "Ilovani qayerdan yuklab olaman?", ru: "Где скачать приложение?", en: "Where do I get the app?" },
    q4a: {
      uz: "Android uchun — <a href=\"" + SITE.play + "\">Google Play</a>. iPhone uchun ilova tez kunda App Store'da chiqadi.",
      ru: "Для Android — в <a href=\"" + SITE.play + "\">Google Play</a>. Для iPhone приложение скоро появится в App Store.",
      en: "For Android — on <a href=\"" + SITE.play + "\">Google Play</a>. The iPhone app is coming to the App Store soon."
    },
    q5: { uz: "Akkauntimni qanday o'chiraman?", ru: "Как удалить аккаунт?", en: "How do I delete my account?" },
    q5a: {
      uz: "Ilovada: Profil → Qurilmalar → «Akkauntni o'chirish». Batafsil — <a href=\"delete-account.html\">akkauntni o'chirish sahifasida</a>.",
      ru: "В приложении: Профиль → Устройства → «Удалить аккаунт». Подробнее — <a href=\"delete-account.html\">на странице удаления аккаунта</a>.",
      en: "In the app: Profile → Devices → «Delete account». Details are on the <a href=\"delete-account.html\">account deletion page</a>."
    },
    q6: { uz: "Qanday qilib 1066 haydovchisi bo'laman?", ru: "Как стать водителем 1066?", en: "How do I become a 1066 driver?" },
    q6a: { uz: "1066 ga qo'ng'iroq qiling — operator shartlarni tushuntiradi va ro'yxatdan o'tishga yordam beradi.", ru: "Позвоните 1066 — оператор расскажет условия и поможет зарегистрироваться.", en: "Call 1066 — the operator explains the terms and helps you sign up." },

    ctEyebrow: { uz: "Aloqa", ru: "Контакты", en: "Contact" },
    ctTitle: { uz: "Biz doim aloqadamiz", ru: "Мы всегда на связи", en: "We are always in touch" },
    ctLead: { uz: "Buyurtma, taklif yoki hamkorlik bo'yicha murojaat qiling.", ru: "Звоните по заказам, предложениям и сотрудничеству.", en: "Get in touch about orders, suggestions or partnership." },
    ctCall: { uz: "Call-markaz", ru: "Колл-центр", en: "Call center" },
    ctCallSub: { uz: "24/7 · qo'ng'iroq qilish uchun bosing", ru: "24/7 · нажмите, чтобы позвонить", en: "24/7 · tap to call" },
    ctMail: { uz: "Email", ru: "Почта", en: "Email" },
    ctMailSub: { uz: "Taklif va hamkorlik uchun", ru: "Для предложений и сотрудничества", en: "For suggestions and partnership" },
    ctArea: { uz: "Xizmat hududi", ru: "Где работаем", en: "Service area" },

    docOffer: { uz: "Ommaviy oferta", ru: "Публичная оферта", en: "Public offer" },
    docPolicy: { uz: "Maxfiylik siyosati", ru: "Политика конфиденциальности", en: "Privacy policy" },
    docDelete: { uz: "Akkauntni o'chirish", ru: "Удаление аккаунта", en: "Delete account" },
    rights: { uz: "Barcha huquqlar himoyalangan.", ru: "Все права защищены.", en: "All rights reserved." },
    home: { uz: "Bosh sahifa", ru: "Главная", en: "Home" },

    /* удаление аккаунта */
    delTitlePage: { uz: "Akkauntni o'chirish — Taxi 1066", ru: "Удаление аккаунта — Такси 1066", en: "Delete account — Taxi 1066" },
    delDesc: { uz: "Taxi 1066 ilovasida akkauntni qanday o'chirish va qaysi ma'lumotlar o'chiriladi.", ru: "Как удалить аккаунт в приложении Такси 1066 и какие данные удаляются.", en: "How to delete your Taxi 1066 account and what data is removed." },
    delEyebrow: { uz: "Taxi 1066 ilovasi", ru: "Приложение Такси 1066", en: "Taxi 1066 app" },
    delH1: { uz: "Akkauntni o'chirish", ru: "Удаление аккаунта", en: "Delete your account" },
    delLead: { uz: "Akkauntingizni istalgan vaqtda ilovaning o'zida o'chirishingiz mumkin. Bu bepul va bir daqiqa vaqt oladi.", ru: "Аккаунт можно удалить в любой момент прямо в приложении. Это бесплатно и занимает минуту.", en: "You can delete your account at any time right in the app. It is free and takes a minute." },
    delInApp: { uz: "Ilovada o'chirish", ru: "Удалить в приложении", en: "Delete in the app" },
    pProfile: { uz: "Profil", ru: "Профиль", en: "Profile" },
    pDevices: { uz: "Qurilmalar", ru: "Устройства", en: "Devices" },
    pDelete: { uz: "Akkauntni o'chirish", ru: "Удалить аккаунт", en: "Delete account" },
    delS1: { uz: "Ilovani oching va menyudan «Profil» ni tanlang.", ru: "Откройте приложение и в меню выберите «Профиль».", en: "Open the app and choose «Profile» in the menu." },
    delS2: { uz: "«Qurilmalar» bo'limiga kiring.", ru: "Откройте «Устройства».", en: "Open «Devices»." },
    delS3: { uz: "Ro'yxat ostidagi «Akkauntni o'chirish» tugmasini bosing va tasdiqlang.", ru: "Нажмите «Удалить аккаунт» под списком и подтвердите.", en: "Tap «Delete account» below the list and confirm." },
    delNote: { uz: "Faol buyurtma bo'lsa, avval uni yakunlang yoki bekor qiling.", ru: "Если есть активный заказ, сначала завершите или отмените его.", en: "If you have an active order, finish or cancel it first." },
    delNoApp: { uz: "Ilovaga kira olmasangiz", ru: "Если нет доступа к приложению", en: "If you can't open the app" },
    delNoAppP: {
      uz: "1066 ga qo'ng'iroq qiling va akkauntni o'chirishni so'rang. Operator telefon raqamingizni tekshiradi va akkauntni o'chiradi.",
      ru: "Позвоните 1066 и попросите удалить аккаунт. Оператор проверит номер телефона и удалит аккаунт.",
      en: "Call 1066 and ask to delete your account. The operator checks your phone number and deletes the account."
    },
    delWhat: { uz: "Nima o'chiriladi", ru: "Что удаляется", en: "What is deleted" },
    delW1: { uz: "Akkaunt: telefon raqami, ism va familiya", ru: "Аккаунт: номер телефона, имя и фамилия", en: "The account: phone number, first and last name" },
    delW2: { uz: "Sevimli manzillar", ru: "Избранные адреса", en: "Favorite places" },
    delW3: { uz: "Kirilgan qurilmalar ro'yxati — barcha telefonlarda chiqiladi", ru: "Список устройств — вход сбрасывается на всех телефонах", en: "The device list — you are signed out on all phones" },
    delW4: { uz: "To'plangan bonuslar — ular qaytarilmaydi", ru: "Накопленные бонусы — они не возвращаются", en: "Collected bonuses — they cannot be restored" },
    delKeep: { uz: "Nima saqlanadi", ru: "Что сохраняется", en: "What is kept" },
    delKeepP: {
      uz: "Bajarilgan safarlar yozuvlari (sana, manzil, narx) buxgalteriya va qonun talablari uchun kompaniya hisobotlarida qoladi. O'chirilgan akkauntni tiklab bo'lmaydi; xohlasangiz, xuddi shu raqam bilan qaytadan ro'yxatdan o'tishingiz mumkin.",
      ru: "Записи о выполненных поездках (дата, адрес, цена) остаются в отчётах компании для бухгалтерии и по требованиям закона. Удалённый аккаунт восстановить нельзя; при желании можно снова зарегистрироваться с тем же номером.",
      en: "Records of completed trips (date, address, fare) stay in the company's reports for accounting and legal requirements. A deleted account cannot be restored; you can sign up again with the same number if you wish."
    }
  };

  var LANGS = ["uz", "ru", "en"];

  function pick() {
    var q = (location.search.match(/[?&]lang=(uz|ru|en)/) || [])[1];
    if (q) return q;
    try {
      var saved = localStorage.getItem("lang");
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) { /* хранилище недоступно */ }
    var nav = (navigator.language || "").toLowerCase();
    if (nav.indexOf("ru") === 0) return "ru";
    if (nav.indexOf("en") === 0) return "en";
    return "uz";
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var item = T[el.getAttribute("data-t")];
      if (item) el.innerHTML = item[lang];
    });
    var page = document.body.getAttribute("data-page");
    var titleKey = page === "delete" ? "delTitlePage" : "title";
    var descKey = page === "delete" ? "delDesc" : "desc";
    document.title = T[titleKey][lang];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", T[descKey][lang]);
    document.querySelectorAll("[data-img]").forEach(function (img) {
      img.src = "img/" + img.getAttribute("data-img") + "_" + lang + ".webp";
    });
    // документы: язык — окончание файла, название компании — в тексте документа
    var company = encodeURIComponent(lang === "ru" ? "Такси 1066" : "Taxi 1066");
    document.querySelectorAll("[data-doc]").forEach(function (a) {
      a.href = SITE.docs + "client-" + a.getAttribute("data-doc") + "-" + lang + ".html?company=" + company;
    });
    document.querySelectorAll(".langs button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  function init() {
    // почта и название фирмы — из настроек вверху
    document.querySelectorAll("[data-email]").forEach(function (el) {
      if (!SITE.email) { el.hidden = true; return; }
      var link = el.querySelector("a");
      if (link) { link.href = "mailto:" + SITE.email; link.textContent = SITE.email; }
    });
    document.querySelectorAll("[data-company]").forEach(function (el) { el.textContent = SITE.company; });
    document.querySelectorAll("[data-play]").forEach(function (a) { a.href = SITE.play; });

    var lang = pick();
    apply(lang);
    document.querySelectorAll(".langs button").forEach(function (b) {
      b.addEventListener("click", function () {
        var next = b.getAttribute("data-lang");
        try { localStorage.setItem("lang", next); } catch (e) { /* не сохраняем */ }
        apply(next);
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
