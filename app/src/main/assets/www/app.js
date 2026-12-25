(() => {
  "use strict";

  const STORAGE_KEY = "mrcrypto_translator_v310";

  // 10 UI Languages
  const UI_LANGS = {
    fa: {
      name: "فارسی", dir: "rtl", title: "ترجمه‌گر مستر کریپتو",
      navTranslate: "ترجمه", navHistory: "تاریخچه", navSettings: "تنظیمات",
      tone: "لحن ترجمه", domain: "حوزه تخصصی", diacritics: "اعراب‌گذاری (دیئاکریتیک)",
      sourceText: "متن مبدأ", result: "نتیجه ترجمه", translate: "ترجمه کن", translating: "در حال ترجمه...",
      mic: "صوتی", paste: "چسباندن", copy: "کپی", share: "اشتراک", listen: "پخش صدا",
      female: "صدای زن", male: "صدای مرد", speed: "سرعت:",
      srcPlaceholder: "متن خود را بنویسید، جای‌گذاری کنید یا از هر برنامه دیگر به اینجا به اشتراک بگذارید...",
      dstPlaceholder: "ترجمه اینجا نمایش داده می‌شود...",
      historyTitle: "تاریخچه ترجمه‌ها", clearAll: "پاک کردن", searchHistory: "جستجو در تاریخچه...",
      apiTitle: "تنظیمات OpenRouter API", apiHint: "کلید API شما فقط روی همین گوشی ذخیره می‌شود.",
      apiKey: "کلید OpenRouter API", model: "مدل هوش مصنوعی", customModel: "شناسه مدل دلخواه",
      save: "ذخیره", test: "تست اتصال", appearance: "ظاهر و خوانایی",
      fontFamily: "فونت", fontSize: "اندازه فونت", themes: "تم رنگی (۱۰ تم)",
      saved: "ذخیره شد!", copied: "کپی شد!", needKey: "ابتدا کلید OpenRouter API را در تنظیمات وارد کنید.",
      noHistory: "هنوز ترجمه‌ای ذخیره نشده است.", listening: "در حال گوش دادن...",
      micUnsupported: "ورودی صوتی روی این WebView پشتیبانی نمی‌شود.",
      sharedLoaded: "متن اشتراک‌گذاری‌شده بارگذاری شد."
    },
    en: {
      name: "English", dir: "ltr", title: "MrCrypto Translator",
      navTranslate: "Translate", navHistory: "History", navSettings: "Settings",
      tone: "Tone", domain: "Domain", diacritics: "Diacritics (Harakat)",
      sourceText: "Source text", result: "Translation", translate: "Translate", translating: "Translating...",
      mic: "Voice", paste: "Paste", copy: "Copy", share: "Share", listen: "Listen",
      female: "Female voice", male: "Male voice", speed: "Speed:",
      srcPlaceholder: "Type, paste, or share text from any app...",
      dstPlaceholder: "Translation appears here...",
      historyTitle: "Translation History", clearAll: "Clear all", searchHistory: "Search history...",
      apiTitle: "OpenRouter API Settings", apiHint: "Your API key is stored locally on this device only.",
      apiKey: "OpenRouter API Key", model: "AI Model", customModel: "Custom Model ID",
      save: "Save", test: "Test Connection", appearance: "Appearance & Reading",
      fontFamily: "Font", fontSize: "Font size", themes: "Themes (10)",
      saved: "Saved!", copied: "Copied!", needKey: "Please enter your OpenRouter API key in Settings first.",
      noHistory: "No translations saved yet.", listening: "Listening...",
      micUnsupported: "Voice input is not supported in this WebView.",
      sharedLoaded: "Shared text loaded."
    },
    ar: {
      name: "العربية", dir: "rtl", title: "مترجم مستر كريبتو",
      navTranslate: "ترجمة", navHistory: "السجل", navSettings: "الإعدادات",
      tone: "النبرة", domain: "المجال", diacritics: "التشكيل (الحركات)",
      sourceText: "النص المصدر", result: "الترجمة", translate: "ترجم", translating: "جارٍ الترجمة...",
      mic: "صوت", paste: "لصق", copy: "نسخ", share: "مشاركة", listen: "استماع",
      female: "صوت أنثوي", male: "صوت ذكوري", speed: "السرعة:",
      srcPlaceholder: "اكتب أو الصق أو شارك النص من أي تطبيق...",
      dstPlaceholder: "تظهر الترجمة هنا...",
      historyTitle: "سجل الترجمة", clearAll: "مسح الكل", searchHistory: "ابحث في السجل...",
      apiTitle: "إعدادات OpenRouter API", apiHint: "يتم حفظ مفتاح API محليًا على جهازك فقط.",
      apiKey: "مفتاح OpenRouter API", model: "النموذج", customModel: "معرّف نموذج مخصص",
      save: "حفظ", test: "اختبار الاتصال", appearance: "المظهر والقراءة",
      fontFamily: "الخط", fontSize: "حجم الخط", themes: "السمات (١٠)",
      saved: "تم الحفظ!", copied: "تم النسخ!", needKey: "أدخل مفتاح OpenRouter API أولاً من الإعدادات.",
      noHistory: "لا توجد ترجمات محفوظة بعد.", listening: "جارٍ الاستماع...",
      micUnsupported: "الإدخال الصوتي غير مدعوم.", sharedLoaded: "تم تحميل النص المشارك."
    },
    tr: {
      name: "Türkçe", dir: "ltr", title: "MrCrypto Çevirmen",
      navTranslate: "Çevir", navHistory: "Geçmiş", navSettings: "Ayarlar",
      tone: "Ton", domain: "Alan", diacritics: "Hareke / Aksan",
      sourceText: "Kaynak metin", result: "Çeviri", translate: "Çevir", translating: "Çevriliyor...",
      mic: "Ses", paste: "Yapıştır", copy: "Kopyala", share: "Paylaş", listen: "Dinle",
      female: "Kadın sesi", male: "Erkek sesi", speed: "Hız:",
      srcPlaceholder: "Yazın, yapıştırın veya başka uygulamadan paylaşın...",
      dstPlaceholder: "Çeviri burada görünür...",
      historyTitle: "Çeviri Geçmişi", clearAll: "Temizle", searchHistory: "Geçmişte ara...",
      apiTitle: "OpenRouter API Ayarları", apiHint: "API anahtarınız yalnızca bu cihazda saklanır.",
      apiKey: "OpenRouter API Anahtarı", model: "AI Modeli", customModel: "Özel Model ID",
      save: "Kaydet", test: "Bağlantıyı Test Et", appearance: "Görünüm",
      fontFamily: "Yazı Tipi", fontSize: "Boyut", themes: "Temalar (10)",
      saved: "Kaydedildi!", copied: "Kopyalandı!", needKey: "Önce Ayarlar'dan OpenRouter API anahtarı girin.",
      noHistory: "Henüz kayıtlı çeviri yok.", listening: "Dinleniyor...",
      micUnsupported: "Ses girişi desteklenmiyor.", sharedLoaded: "Paylaşılan metin yüklendi."
    },
    ckb: {
      name: "کوردی (سۆرانی)", dir: "rtl", title: "وەرگێڕی مستر کریپتۆ",
      navTranslate: "وەرگێڕان", navHistory: "مێژوو", navSettings: "ڕێکخستن",
      tone: "تۆن", domain: "بوار", diacritics: "حەرەکات",
      sourceText: "دەقی سەرچاوە", result: "ئەنجامی وەرگێڕان", translate: "وەرگێڕە", translating: "وەرگێڕان...",
      mic: "دەنگ", paste: "لکاندن", copy: "کۆپی", share: "هاوبەشکردن", listen: "گوێگرتن",
      female: "دەنگی مێ", male: "دەنگی نێر", speed: "خێرایی:",
      srcPlaceholder: "دەقەکەت بنووسە یان لە بەرنامەیەکی ترەوە بینێرە...",
      dstPlaceholder: "وەرگێڕان لێرە دەردەکەوێت...",
      historyTitle: "مێژووی وەرگێڕان", clearAll: "سڕینەوە", searchHistory: "گەڕان لە مێژوو...",
      apiTitle: "ڕێکخستنی OpenRouter API", apiHint: "کلیلی API تەنها لەم مۆبایلەدا هەڵدەگیرێت.",
      apiKey: "کلیلی OpenRouter API", model: "مۆدێل", customModel: "مۆدێلی تایبەت",
      save: "پاشەکەوت", test: "تاقیکردنەوە", appearance: "ڕووکار",
      fontFamily: "فۆنت", fontSize: "قەبارە", themes: "ڕەنگەکان (١٠)",
      saved: "پاشەکەوت کرا!", copied: "کۆپی کرا!", needKey: "سەرەتا کلیلی API داخڵ بکە.",
      noHistory: "هیچ وەرگێڕانێک نییە.", listening: "گوێ دەگرێت...",
      micUnsupported: "دەنگ پشتگیری ناکرێت.", sharedLoaded: "دەقی هاوبەشکراو هێنرا."
    },
    de: {
      name: "Deutsch", dir: "ltr", title: "MrCrypto Übersetzer",
      navTranslate: "Übersetzen", navHistory: "Verlauf", navSettings: "Einstellungen",
      tone: "Tonfall", domain: "Fachgebiet", diacritics: "Diakritika",
      sourceText: "Ausgangstext", result: "Übersetzung", translate: "Übersetzen", translating: "Übersetze...",
      mic: "Sprache", paste: "Einfügen", copy: "Kopieren", share: "Teilen", listen: "Anhören",
      female: "Weiblich", male: "Männlich", speed: "Tempo:",
      srcPlaceholder: "Text eingeben, einfügen oder teilen...", dstPlaceholder: "Übersetzung erscheint hier...",
      historyTitle: "Verlauf", clearAll: "Löschen", searchHistory: "Im Verlauf suchen...",
      apiTitle: "OpenRouter API", apiHint: "Schlüssel wird nur lokal gespeichert.",
      apiKey: "API-Schlüssel", model: "Modell", customModel: "Eigene Modell-ID",
      save: "Speichern", test: "Testen", appearance: "Darstellung",
      fontFamily: "Schrift", fontSize: "Größe", themes: "Themes (10)",
      saved: "Gespeichert!", copied: "Kopiert!", needKey: "Bitte zuerst API-Schlüssel eingeben.",
      noHistory: "Noch kein Verlauf.", listening: "Hört zu...",
      micUnsupported: "Spracheingabe nicht unterstützt.", sharedLoaded: "Geteilter Text geladen."
    },
    fr: {
      name: "Français", dir: "ltr", title: "MrCrypto Traducteur",
      navTranslate: "Traduire", navHistory: "Historique", navSettings: "Réglages",
      tone: "Ton", domain: "Domaine", diacritics: "Diacritiques",
      sourceText: "Texte source", result: "Traduction", translate: "Traduire", translating: "Traduction...",
      mic: "Voix", paste: "Coller", copy: "Copier", share: "Partager", listen: "Écouter",
      female: "Voix femme", male: "Voix homme", speed: "Vitesse:",
      srcPlaceholder: "Saisir, coller ou partager un texte...", dstPlaceholder: "La traduction apparaît ici...",
      historyTitle: "Historique", clearAll: "Tout effacer", searchHistory: "Rechercher...",
      apiTitle: "Paramètres OpenRouter", apiHint: "Clé stockée localement uniquement.",
      apiKey: "Clé API OpenRouter", model: "Modèle", customModel: "ID modèle personnalisé",
      save: "Enregistrer", test: "Tester", appearance: "Apparence",
      fontFamily: "Police", fontSize: "Taille", themes: "Thèmes (10)",
      saved: "Enregistré !", copied: "Copié !", needKey: "Veuillez saisir votre clé API.",
      noHistory: "Aucune traduction.", listening: "Écoute...",
      micUnsupported: "Dictée non prise en charge.", sharedLoaded: "Texte partagé chargé."
    },
    ru: {
      name: "Русский", dir: "ltr", title: "MrCrypto Переводчик",
      navTranslate: "Перевод", navHistory: "История", navSettings: "Настройки",
      tone: "Тон", domain: "Сфера", diacritics: "Огласовки",
      sourceText: "Исходный текст", result: "Перевод", translate: "Перевести", translating: "Перевод...",
      mic: "Голос", paste: "Вставить", copy: "Копировать", share: "Поделиться", listen: "Озвучить",
      female: "Женский", male: "Мужской", speed: "Скорость:",
      srcPlaceholder: "Введите, вставьте или поделитесь текстом...", dstPlaceholder: "Перевод появится здесь...",
      historyTitle: "История", clearAll: "Очистить", searchHistory: "Поиск...",
      apiTitle: "Настройки OpenRouter", apiHint: "Ключ хранится только на устройстве.",
      apiKey: "API ключ", model: "Модель", customModel: "Свой ID модели",
      save: "Сохранить", test: "Тест", appearance: "Оформление",
      fontFamily: "Шрифт", fontSize: "Размер", themes: "Темы (10)",
      saved: "Сохранено!", copied: "Скопировано!", needKey: "Сначала введите API ключ.",
      noHistory: "История пуста.", listening: "Слушаю...",
      micUnsupported: "Голосовой ввод не поддерживается.", sharedLoaded: "Текст получен."
    },
    zh: {
      name: "中文", dir: "ltr", title: "MrCrypto 翻译器",
      navTranslate: "翻译", navHistory: "历史", navSettings: "设置",
      tone: "语气", domain: "领域", diacritics: "变音符号",
      sourceText: "原文", result: "译文", translate: "立即翻译", translating: "翻译中...",
      mic: "语音", paste: "粘贴", copy: "复制", share: "分享", listen: "朗读",
      female: "女声", male: "男声", speed: "语速:",
      srcPlaceholder: "输入、粘贴或从其他应用分享文本...", dstPlaceholder: "译文将显示在这里...",
      historyTitle: "历史记录", clearAll: "清空", searchHistory: "搜索...",
      apiTitle: "OpenRouter API 设置", apiHint: "密钥仅保存在本机。",
      apiKey: "API 密钥", model: "模型", customModel: "自定义模型 ID",
      save: "保存", test: "测试连接", appearance: "外观",
      fontFamily: "字体", fontSize: "字号", themes: "主题 (10)",
      saved: "已保存！", copied: "已复制！", needKey: "请先填写 API 密钥。",
      noHistory: "暂无记录。", listening: "正在聆听...",
      micUnsupported: "不支持语音输入。", sharedLoaded: "已加载分享文本。"
    },
    es: {
      name: "Español", dir: "ltr", title: "MrCrypto Traductor",
      navTranslate: "Traducir", navHistory: "Historial", navSettings: "Ajustes",
      tone: "Tono", domain: "Dominio", diacritics: "Diacríticos",
      sourceText: "Texto origen", result: "Traducción", translate: "Traducir", translating: "Traduciendo...",
      mic: "Voz", paste: "Pegar", copy: "Copiar", share: "Compartir", listen: "Escuchar",
      female: "Voz mujer", male: "Voz hombre", speed: "Velocidad:",
      srcPlaceholder: "Escribe, pega o comparte texto...", dstPlaceholder: "La traducción aparecerá aquí...",
      historyTitle: "Historial", clearAll: "Borrar todo", searchHistory: "Buscar...",
      apiTitle: "OpenRouter API", apiHint: "La clave se guarda solo en este dispositivo.",
      apiKey: "Clave API", model: "Modelo", customModel: "ID de modelo",
      save: "Guardar", test: "Probar", appearance: "Apariencia",
      fontFamily: "Fuente", fontSize: "Tamaño", themes: "Temas (10)",
      saved: "¡Guardado!", copied: "¡Copiado!", needKey: "Ingresa tu clave API primero.",
      noHistory: "Sin traducciones.", listening: "Escuchando...",
      micUnsupported: "Voz no compatible.", sharedLoaded: "Texto compartido cargado."
    }
  };

  // 10 Themes
  const THEMES = [
    { id: "obsidian", name: "Obsidian Dark", bg: "#0a0e1a", accent: "#10b981", light: false },
    { id: "emerald", name: "Emerald Neon", bg: "#041511", accent: "#34d399", light: false },
    { id: "midnight", name: "Midnight Blue", bg: "#071124", accent: "#38bdf8", light: false },
    { id: "gold", name: "Amber Gold", bg: "#120f08", accent: "#f59e0b", light: false },
    { id: "cyberpunk", name: "Cyberpunk", bg: "#10071f", accent: "#ec4899", light: false },
    { id: "forest", name: "Forest Night", bg: "#0b140f", accent: "#22c55e", light: false },
    { id: "rose", name: "Rose Quartz", bg: "#180b12", accent: "#fb7185", light: false },
    { id: "light", name: "Minimal Light", bg: "#f4f6fa", accent: "#059669", light: true },
    { id: "sepia", name: "Paper Sepia", bg: "#f5efe2", accent: "#b45309", light: true },
    { id: "arctic", name: "Arctic Frost", bg: "#eef5f9", accent: "#0284c7", light: true }
  ];

  // 48 Translation Languages (incl. Kurdish & Turkic languages)
  const LANGS = [
    { code: "auto", label: "Auto Detect / تشخیص خودکار", bcp: "en-US" },
    { code: "fa", label: "Persian — فارسی", bcp: "fa-IR" },
    { code: "en", label: "English — انگلیسی", bcp: "en-US" },
    { code: "ar", label: "Arabic — العربية", bcp: "ar-SA" },
    { code: "ckb", label: "Kurdish (Sorani) — کوردی سۆرانی", bcp: "ckb" },
    { code: "kmr", label: "Kurdish (Kurmanji) — Kurmancî", bcp: "ku" },
    { code: "tr", label: "Turkish — Türkçe", bcp: "tr-TR" },
    { code: "az", label: "Azerbaijani — Azərbaycan", bcp: "az-AZ" },
    { code: "uz", label: "Uzbek — Oʻzbek", bcp: "uz-UZ" },
    { code: "kk", label: "Kazakh — Қазақша", bcp: "kk-KZ" },
    { code: "tk", label: "Turkmen — Türkmençe", bcp: "tk" },
    { code: "ky", label: "Kyrgyz — Кыргызча", bcp: "ky-KG" },
    { code: "ug", label: "Uyghur — ئۇيغۇرچە", bcp: "ug" },
    { code: "tt", label: "Tatar — Татарча", bcp: "tt" },
    { code: "de", label: "German — Deutsch", bcp: "de-DE" },
    { code: "fr", label: "French — Français", bcp: "fr-FR" },
    { code: "es", label: "Spanish — Español", bcp: "es-ES" },
    { code: "it", label: "Italian — Italiano", bcp: "it-IT" },
    { code: "pt", label: "Portuguese — Português", bcp: "pt-BR" },
    { code: "ru", label: "Russian — Русский", bcp: "ru-RU" },
    { code: "uk", label: "Ukrainian — Українська", bcp: "uk-UA" },
    { code: "zh", label: "Chinese (Simplified) — 中文", bcp: "zh-CN" },
    { code: "zh-TW", label: "Chinese (Traditional) — 繁體", bcp: "zh-TW" },
    { code: "ja", label: "Japanese — 日本語", bcp: "ja-JP" },
    { code: "ko", label: "Korean — 한국어", bcp: "ko-KR" },
    { code: "hi", label: "Hindi — हिन्दी", bcp: "hi-IN" },
    { code: "ur", label: "Urdu — اردو", bcp: "ur-PK" },
    { code: "ps", label: "Pashto — پښتو", bcp: "ps" },
    { code: "tg", label: "Tajik — Тоҷикӣ", bcp: "tg" },
    { code: "he", label: "Hebrew — עברית", bcp: "he-IL" },
    { code: "nl", label: "Dutch — Nederlands", bcp: "nl-NL" },
    { code: "sv", label: "Swedish — Svenska", bcp: "sv-SE" },
    { code: "no", label: "Norwegian — Norsk", bcp: "nb-NO" },
    { code: "da", label: "Danish — Dansk", bcp: "da-DK" },
    { code: "fi", label: "Finnish — Suomi", bcp: "fi-FI" },
    { code: "pl", label: "Polish — Polski", bcp: "pl-PL" },
    { code: "cs", label: "Czech — Čeština", bcp: "cs-CZ" },
    { code: "sk", label: "Slovak — Slovenčina", bcp: "sk-SK" },
    { code: "ro", label: "Romanian — Română", bcp: "ro-RO" },
    { code: "hu", label: "Hungarian — Magyar", bcp: "hu-HU" },
    { code: "el", label: "Greek — Ελληνικά", bcp: "el-GR" },
    { code: "bg", label: "Bulgarian — Български", bcp: "bg-BG" },
    { code: "hr", label: "Croatian — Hrvatski", bcp: "hr-HR" },
    { code: "sr", label: "Serbian — Српски", bcp: "sr-RS" },
    { code: "id", label: "Indonesian — Bahasa Indonesia", bcp: "id-ID" },
    { code: "ms", label: "Malay — Bahasa Melayu", bcp: "ms-MY" },
    { code: "vi", label: "Vietnamese — Tiếng Việt", bcp: "vi-VN" },
    { code: "th", label: "Thai — ไทย", bcp: "th-TH" },
    { code: "sw", label: "Swahili — Kiswahili", bcp: "sw-KE" }
  ];

  // 8 Tones
  const TONES = [
    { id: "natural", label: "Natural / طبیعی" },
    { id: "formal", label: "Formal / رسمی" },
    { id: "casual", label: "Casual / دوستانه" },
    { id: "business", label: "Business / حرفه‌ای" },
    { id: "literary", label: "Literary / ادبی" },
    { id: "academic", label: "Academic / دانشگاهی" },
    { id: "crypto", label: "Crypto & Web3 / کریپتویی" },
    { id: "concise", label: "Concise / کوتاه و دقیق" }
  ];

  // 10 Specialized Domains
  const DOMAINS = [
    { id: "general", label: "General / عمومی" },
    { id: "crypto", label: "Crypto & Blockchain / کریپتو" },
    { id: "finance", label: "Finance & Trading / مالی و ترید" },
    { id: "tech", label: "Software & Tech / فناوری" },
    { id: "legal", label: "Legal / حقوقی" },
    { id: "medical", label: "Medical / پزشکی" },
    { id: "marketing", label: "Marketing & SEO / بازاریابی" },
    { id: "academic", label: "Academic / علمی" },
    { id: "ecommerce", label: "E-Commerce / فروشگاهی" },
    { id: "gaming", label: "Gaming & Social / بازی و شبکه" }
  ];

  const FONT_MAP = {
    system: 'system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif',
    tahoma: 'Tahoma, Arial, sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    mono: '"SFMono-Regular", Consolas, monospace'
  };

  const defaultState = {
    uiLang: "fa",
    theme: "obsidian",
    sourceLang: "auto",
    targetLang: "fa",
    tone: "natural",
    domain: "crypto",
    diacritics: false,
    fontFamily: "system",
    fontSize: "16",
    apiKey: "",
    model: "google/gemini-2.0-flash-001",
    customModel: "",
    ttsGender: "female",
    ttsSpeed: 1.0,
    history: []
  };

  let state = loadState();
  let currentTab = "translate";
  let recognition = null;
  let isRecording = false;
  let lastResultText = "";

  const $ = (id) => document.getElementById(id);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function t(key) {
    return (UI_LANGS[state.uiLang] && UI_LANGS[state.uiLang][key]) || UI_LANGS.en[key] || key;
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function setStatus(msg, type = "") {
    const el = $("statusMsg");
    if (!msg) {
      el.className = "status-msg";
      el.textContent = "";
      return;
    }
    el.textContent = msg;
    el.className = `status-msg show ${type}`;
  }

  function populateSelects() {
    const uiSel = $("uiLangQuick");
    uiSel.innerHTML = Object.entries(UI_LANGS)
      .map(([k, v]) => `<option value="${k}">${v.name}</option>`)
      .join("");
    uiSel.value = state.uiLang;

    const src = $("sourceLang");
    const dst = $("targetLang");
    src.innerHTML = LANGS.map((l) => `<option value="${l.code}">${l.label}</option>`).join("");
    dst.innerHTML = LANGS.filter((l) => l.code !== "auto")
      .map((l) => `<option value="${l.code}">${l.label}</option>`)
      .join("");
    src.value = state.sourceLang;
    dst.value = state.targetLang;

    $("toneSelect").innerHTML = TONES.map((x) => `<option value="${x.id}">${x.label}</option>`).join("");
    $("toneSelect").value = state.tone;

    $("domainSelect").innerHTML = DOMAINS.map((x) => `<option value="${x.id}">${x.label}</option>`).join("");
    $("domainSelect").value = state.domain;

    $("diacriticsToggle").checked = !!state.diacritics;
    $("fontFamily").value = state.fontFamily;
    $("fontSize").value = state.fontSize;
    $("apiKey").value = state.apiKey;
    $("modelSelect").value = state.model;
    $("customModel").value = state.customModel;
    $("customModelWrap").style.display = state.model === "custom" ? "block" : "none";
    $("ttsGender").value = state.ttsGender;
    $("ttsSpeed").value = state.ttsSpeed;
    $("ttsSpeedVal").textContent = `${Number(state.ttsSpeed).toFixed(1)}x`;

    renderThemes();
  }

  function renderThemes() {
    const grid = $("themeGrid");
    grid.innerHTML = THEMES.map((th) => `
      <button type="button" class="theme-chip ${state.theme === th.id ? "active" : ""}" data-theme-id="${th.id}">
        <span class="swatch" style="background:linear-gradient(135deg, ${th.bg} 50%, ${th.accent} 50%);"></span>
        <span>${th.name}</span>
      </button>
    `).join("");
    grid.querySelectorAll("[data-theme-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theme = btn.dataset.themeId;
        applyTheme();
        renderThemes();
        saveState();
      });
    });
  }

  function applyTheme() {
    const th = THEMES.find((x) => x.id === state.theme) || THEMES[0];
    document.documentElement.setAttribute("data-theme", th.id);
    if (window.AndroidBridge && typeof window.AndroidBridge.updateSystemBars === "function") {
      try {
        window.AndroidBridge.updateSystemBars(th.bg, !!th.light);
      } catch {}
    }
  }

  function applyTypography() {
    document.documentElement.style.setProperty("--font-family", FONT_MAP[state.fontFamily] || FONT_MAP.system);
    document.documentElement.style.setProperty("--font-size", `${state.fontSize}px`);
  }

  function applyUILang() {
    const cfg = UI_LANGS[state.uiLang] || UI_LANGS.fa;
    document.documentElement.lang = state.uiLang;
    document.documentElement.dir = cfg.dir;
    $("appTitle").textContent = cfg.title;
    $("navTranslate").textContent = cfg.navTranslate;
    $("navHistory").textContent = cfg.navHistory;
    $("navSettings").textContent = cfg.navSettings;
    $("lblTone").textContent = cfg.tone;
    $("lblDomain").textContent = cfg.domain;
    $("lblDiacritics").textContent = cfg.diacritics;
    $("lblSourceText").textContent = cfg.sourceText;
    $("lblResult").textContent = cfg.result;
    $("lblTranslate").textContent = cfg.translate;
    $("lblMic").textContent = cfg.mic;
    $("lblPaste").textContent = cfg.paste;
    $("lblCopy").textContent = cfg.copy;
    $("lblShare").textContent = cfg.share;
    $("lblListen").textContent = cfg.listen;
    $("optFemale").textContent = cfg.female;
    $("optMale").textContent = cfg.male;
    $("lblSpeed").textContent = cfg.speed;
    $("sourceText").placeholder = cfg.srcPlaceholder;
    if (!lastResultText) $("outputText").textContent = cfg.dstPlaceholder;
    $("lblHistoryTitle").textContent = cfg.historyTitle;
    $("lblClearAll").textContent = cfg.clearAll;
    $("historySearch").placeholder = cfg.searchHistory;
    $("lblApiTitle").textContent = cfg.apiTitle;
    $("lblApiHint").textContent = cfg.apiHint;
    $("lblApiKey").textContent = cfg.apiKey;
    $("lblModel").textContent = cfg.model;
    $("lblCustomModel").textContent = cfg.customModel;
    $("lblSave").textContent = cfg.save;
    $("lblTest").textContent = cfg.test;
    $("lblAppearance").textContent = cfg.appearance;
    $("lblFontFamily").textContent = cfg.fontFamily;
    $("lblFontSize").textContent = cfg.fontSize;
    $("lblThemes").textContent = cfg.themes;
    updateApiBadge();
    renderHistory();
  }

  function updateApiBadge() {
    const model = getActiveModel();
    const shortName = model.includes("/") ? model.split("/")[1] : model;
    $("apiBadge").textContent = state.apiKey ? shortName : `${shortName} • No Key`;
  }

  function getActiveModel() {
    return state.model === "custom" ? (state.customModel.trim() || "google/gemini-2.0-flash-001") : state.model;
  }

  function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    $(`view-${tab}`).classList.add("active");
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    if (tab === "history") renderHistory();
  }

  // Translation via OpenRouter
  async function translateNow() {
    const text = $("sourceText").value.trim();
    if (!text) return;

    if (!state.apiKey.trim()) {
      setStatus(t("needKey"), "error");
      showToast(t("needKey"));
      switchTab("settings");
      return;
    }

    const btn = $("translateBtn");
    btn.disabled = true;
    $("lblTranslate").textContent = t("translating");
    setStatus("");

    const srcObj = LANGS.find((l) => l.code === state.sourceLang);
    const dstObj = LANGS.find((l) => l.code === state.targetLang);
    const toneObj = TONES.find((x) => x.id === state.tone);
    const domainObj = DOMAINS.find((x) => x.id === state.domain);

    const systemPrompt = [
      "You are MrCrypto Translator v3.1.0, an expert multilingual translator.",
      `Translate the user's text from ${srcObj ? srcObj.label : "Auto Detect"} to ${dstObj ? dstObj.label : "Persian"}.`,
      `Tone: ${toneObj ? toneObj.label : "Natural"}.`,
      `Specialized domain: ${domainObj ? domainObj.label : "General"}.`,
      state.diacritics ? "Include accurate diacritics / harakat where applicable (e.g. Arabic/Persian)." : "Do not add unnecessary diacritics.",
      "Preserve crypto tickers, URLs, numbers, and formatting. Output ONLY the translated text with no extra commentary."
    ].join(" ");

    try {
      const resp = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${state.apiKey.trim()}`,
          "HTTP-Referer": "https://mrcrypto-translator.app",
          "X-Title": "MrCrypto Translator v3.1.0"
        },
        body: JSON.stringify({
          model: getActiveModel(),
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: text }
          ],
          temperature: 0.2
        })
      });

      const data = await resp.json();
      if (!resp.ok || !data.choices || !data.choices[0]) {
        const errMsg = (data.error && data.error.message) || `HTTP ${resp.status}`;
        throw new Error(errMsg);
      }

      const translated = (data.choices[0].message.content || "").trim();
      lastResultText = translated;
      const out = $("outputText");
      out.textContent = translated;
      out.classList.remove("empty");
      $("detectedInfo").textContent = `${state.sourceLang} → ${state.targetLang}`;

      // Save history
      state.history.unshift({
        id: Date.now(),
        src: text,
        dst: translated,
        from: state.sourceLang,
        to: state.targetLang,
        tone: state.tone,
        domain: state.domain,
        time: new Date().toLocaleString()
      });
      if (state.history.length > 100) state.history = state.history.slice(0, 100);
      saveState();
    } catch (err) {
      setStatus(`Error: ${err.message}`, "error");
    } finally {
      btn.disabled = false;
      $("lblTranslate").textContent = t("translate");
    }
  }

  async function testConnection() {
    if (!state.apiKey.trim()) {
      setStatus(t("needKey"), "error");
      showToast(t("needKey"));
      return;
    }
    showToast("Testing...");
    try {
      const resp = await fetch("https://openrouter.ai/api/v1/models", {
        headers: { "Authorization": `Bearer ${state.apiKey.trim()}` }
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      showToast("OK — OpenRouter Connected ✓");
    } catch (e) {
      showToast(`Failed: ${e.message}`);
    }
  }

  // Voice Input (Web Speech API + Android runtime permission hook)
  function toggleMic() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast(t("micUnsupported"));
      return;
    }

    if (window.AndroidBridge && typeof window.AndroidBridge.requestAudioPermission === "function") {
      try {
        window.AndroidBridge.requestAudioPermission();
      } catch {}
    }

    if (isRecording && recognition) {
      recognition.stop();
      return;
    }

    recognition = new SpeechRec();
    const langEntry = LANGS.find((l) => l.code === state.sourceLang);
    recognition.lang = state.sourceLang === "auto" ? (state.uiLang === "fa" ? "fa-IR" : "en-US") : ((langEntry && langEntry.bcp) || "en-US");
    recognition.interimResults = true;
    recognition.continuous = false;

    const btn = $("micBtn");
    recognition.onstart = () => {
      isRecording = true;
      btn.classList.add("mic-recording");
      setStatus(t("listening"), "ok");
    };
    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      $("sourceText").value = transcript;
      $("charCount").textContent = transcript.length;
    };
    recognition.onerror = (event) => {
      setStatus(`Mic: ${event.error}`, "error");
    };
    recognition.onend = () => {
      isRecording = false;
      btn.classList.remove("mic-recording");
      setStatus("");
    };

    try {
      recognition.start();
    } catch (e) {
      isRecording = false;
      btn.classList.remove("mic-recording");
      setStatus(`Mic: ${e.message}`, "error");
    }
  }

  // Text-to-Speech (Male/Female + Speed)
  function speakText(text, langCode) {
    if (!text || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const entry = LANGS.find((l) => l.code === langCode);
    const targetBcp = (entry && entry.bcp) || "en-US";
    utter.lang = targetBcp;
    utter.rate = Number(state.ttsSpeed) || 1.0;

    const voices = window.speechSynthesis.getVoices() || [];
    const wantFemale = state.ttsGender === "female";
    const matchLang = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith(targetBcp.slice(0, 2).toLowerCase()));
    const pool = matchLang.length ? matchLang : voices;
    const femaleHints = /female|woman|zira|samantha|aria|jenny|sara|mina|anna|helena/i;
    const maleHints = /male|man|david|mark|guy|daniel|ali|reza|alex|george/i;
    const chosen = pool.find((v) => (wantFemale ? femaleHints.test(v.name) : maleHints.test(v.name))) || pool[0];
    if (chosen) utter.voice = chosen;
    window.speechSynthesis.speak(utter);
  }

  function renderHistory() {
    const q = $("historySearch").value.trim().toLowerCase();
    const list = $("historyList");
    const items = state.history.filter(
      (h) => !q || h.src.toLowerCase().includes(q) || h.dst.toLowerCase().includes(q)
    );
    if (!items.length) {
      list.innerHTML = `<div class="card small-note">${t("noHistory")}</div>`;
      return;
    }
    list.innerHTML = items.map((h) => `
      <div class="history-item" data-id="${h.id}">
        <div class="history-meta">
          <span>${escapeHtml(h.from)} → ${escapeHtml(h.to)} • ${escapeHtml(h.time || "")}</span>
          <span style="display:flex;gap:6px;">
            <button type="button" class="icon-btn" style="height:28px;min-width:28px;padding:0 6px;" data-restore="${h.id}">↩</button>
            <button type="button" class="icon-btn" style="height:28px;min-width:28px;padding:0 6px;color:var(--danger);" data-del="${h.id}">✕</button>
          </span>
        </div>
        <div class="history-src">${escapeHtml(h.src)}</div>
        <div class="history-dst">${escapeHtml(h.dst)}</div>
      </div>
    `).join("");

    list.querySelectorAll("[data-restore]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.history.find((x) => String(x.id) === btn.dataset.restore);
        if (!item) return;
        $("sourceText").value = item.src;
        $("charCount").textContent = item.src.length;
        lastResultText = item.dst;
        $("outputText").textContent = item.dst;
        $("outputText").classList.remove("empty");
        switchTab("translate");
      });
    });

    list.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.history = state.history.filter((x) => String(x.id) !== btn.dataset.del);
        saveState();
        renderHistory();
      });
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  // Android Share Intent bridge
  window.onAndroidSharedText = function (text) {
    if (!text) return;
    switchTab("translate");
    $("sourceText").value = text;
    $("charCount").textContent = text.length;
    showToast(t("sharedLoaded"));
  };

  // Android hardware back button hook
  window.handleAndroidBack = function () {
    if (currentTab !== "translate") {
      switchTab("translate");
      return true;
    }
    return false;
  };

  // Bind events
  function bindEvents() {
    $("uiLangQuick").addEventListener("change", (e) => {
      state.uiLang = e.target.value;
      saveState();
      applyUILang();
    });

    $("sourceLang").addEventListener("change", (e) => { state.sourceLang = e.target.value; saveState(); });
    $("targetLang").addEventListener("change", (e) => { state.targetLang = e.target.value; saveState(); });
    $("toneSelect").addEventListener("change", (e) => { state.tone = e.target.value; saveState(); });
    $("domainSelect").addEventListener("change", (e) => { state.domain = e.target.value; saveState(); });
    $("diacriticsToggle").addEventListener("change", (e) => { state.diacritics = e.target.checked; saveState(); });

    $("swapBtn").addEventListener("click", () => {
      if (state.sourceLang === "auto") return;
      const tmp = state.sourceLang;
      state.sourceLang = state.targetLang;
      state.targetLang = tmp;
      $("sourceLang").value = state.sourceLang;
      $("targetLang").value = state.targetLang;
      saveState();
    });

    $("sourceText").addEventListener("input", (e) => {
      $("charCount").textContent = e.target.value.length;
    });

    $("translateBtn").addEventListener("click", translateNow);
    $("micBtn").addEventListener("click", toggleMic);

    $("pasteBtn").addEventListener("click", async () => {
      try {
        const txt = await navigator.clipboard.readText();
        $("sourceText").value = txt;
        $("charCount").textContent = txt.length;
      } catch {
        showToast("Clipboard unavailable");
      }
    });

    $("clearBtn").addEventListener("click", () => {
      $("sourceText").value = "";
      $("charCount").textContent = "0";
      setStatus("");
    });

    $("copyBtn").addEventListener("click", () => {
      if (!lastResultText) return;
      if (window.AndroidBridge && window.AndroidBridge.copyToClipboard) {
        window.AndroidBridge.copyToClipboard(lastResultText);
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(lastResultText).catch(() => {});
      }
      showToast(t("copied"));
    });

    $("shareBtn").addEventListener("click", () => {
      if (!lastResultText) return;
      if (window.AndroidBridge && window.AndroidBridge.shareText) {
        window.AndroidBridge.shareText(lastResultText);
      } else if (navigator.share) {
        navigator.share({ text: lastResultText }).catch(() => {});
      }
    });

    $("speakSrcBtn").addEventListener("click", () => speakText($("sourceText").value.trim(), state.sourceLang === "auto" ? state.uiLang : state.sourceLang));
    $("speakDstBtn").addEventListener("click", () => speakText(lastResultText, state.targetLang));
    $("stopTtsBtn").addEventListener("click", () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); });

    $("ttsGender").addEventListener("change", (e) => { state.ttsGender = e.target.value; saveState(); });
    $("ttsSpeed").addEventListener("input", (e) => {
      state.ttsSpeed = Number(e.target.value);
      $("ttsSpeedVal").textContent = `${state.ttsSpeed.toFixed(1)}x`;
      saveState();
    });

    $("modelSelect").addEventListener("change", (e) => {
      state.model = e.target.value;
      $("customModelWrap").style.display = state.model === "custom" ? "block" : "none";
      saveState();
      updateApiBadge();
    });

    $("saveApiBtn").addEventListener("click", () => {
      state.apiKey = $("apiKey").value.trim();
      state.model = $("modelSelect").value;
      state.customModel = $("customModel").value.trim();
      saveState();
      updateApiBadge();
      showToast(t("saved"));
    });

    $("testApiBtn").addEventListener("click", testConnection);

    $("fontFamily").addEventListener("change", (e) => {
      state.fontFamily = e.target.value;
      applyTypography();
      saveState();
    });

    $("fontSize").addEventListener("change", (e) => {
      state.fontSize = e.target.value;
      applyTypography();
      saveState();
    });

    $("historySearch").addEventListener("input", renderHistory);
    $("clearHistoryBtn").addEventListener("click", () => {
      state.history = [];
      saveState();
      renderHistory();
    });

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
  }

  function init() {
    populateSelects();
    applyTheme();
    applyTypography();
    applyUILang();
    bindEvents();

    if (window.__PENDING_SHARED_TEXT__) {
      const txt = window.__PENDING_SHARED_TEXT__;
      window.__PENDING_SHARED_TEXT__ = null;
      window.onAndroidSharedText(txt);
    } else if (window.AndroidBridge && typeof window.AndroidBridge.getPendingSharedText === "function") {
      try {
        const pending = window.AndroidBridge.getPendingSharedText();
        if (pending) window.onAndroidSharedText(pending);
      } catch {}
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
