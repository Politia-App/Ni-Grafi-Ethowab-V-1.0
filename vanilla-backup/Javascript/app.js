// ═══════════════════════════════════════════════════════
// BIBLE DATA
// ═══════════════════════════════════════════════════════
const BOOKS = {
    old: [
        { id: "gen", ar: "تكوين", en: "Genesis", fr: "Genèse", de: "Genesis", cop: "Ⲅⲉⲛⲉⲥⲓⲥ", ch: 50 },
        { id: "exo", ar: "خروج", en: "Exodus", fr: "Exode", de: "Exodus", cop: "Ⲉⲝⲟⲇⲟⲥ", ch: 40 },
        { id: "lev", ar: "لاويين", en: "Leviticus", fr: "Lévitique", de: "Levitikus", cop: "Ⲗⲉⲩⲓⲧⲓⲕⲟⲛ", ch: 27 },
        { id: "num", ar: "عدد", en: "Numbers", fr: "Nombres", de: "Numeri", cop: "Ⲁⲣⲓⲑⲙⲟⲥ", ch: 36 },
        { id: "deu", ar: "تثنية", en: "Deuteronomy", fr: "Deutéronome", de: "Deuteronomium", cop: "Ⲇⲉⲩⲧⲉⲣⲟⲛⲟⲙⲓⲟⲛ", ch: 34 },
        { id: "jos", ar: "يشوع", en: "Joshua", fr: "Josué", de: "Josua", cop: "Ⲓⲏⲥⲟⲩⲥ", ch: 24 },
        { id: "jdg", ar: "قضاة", en: "Judges", fr: "Juges", de: "Richter", cop: "Ⲕⲣⲓⲧⲁⲓ", ch: 21 },
        { id: "rut", ar: "راعوث", en: "Ruth", fr: "Ruth", de: "Ruth", cop: "Ⲣⲟⲩⲑ", ch: 4 },
        { id: "1sa", ar: "صموئيل الأول", en: "1 Samuel", fr: "1 Samuel", de: "1 Samuel", cop: "Ⲁ Ⲥⲁⲙⲟⲩⲏⲗ", ch: 31 },
        { id: "2sa", ar: "صموئيل الثاني", en: "2 Samuel", fr: "2 Samuel", de: "2 Samuel", cop: "Ⲃ Ⲥⲁⲙⲟⲩⲏⲗ", ch: 24 },
        { id: "1ki", ar: "ملوك الأول", en: "1 Kings", fr: "1 Rois", de: "1 Könige", cop: "Ⲁ Ⲃⲁⲥⲓⲗⲉⲓⲱⲛ", ch: 22 },
        { id: "2ki", ar: "ملوك الثاني", en: "2 Kings", fr: "2 Rois", de: "2 Könige", cop: "Ⲃ Ⲃⲁⲥⲓⲗⲉⲓⲱⲛ", ch: 25 },
        { id: "psa", ar: "مزامير", en: "Psalms", fr: "Psaumes", de: "Psalmen", cop: "Ⲯⲁⲗⲙⲟⲓ", ch: 150 },
        { id: "pro", ar: "أمثال", en: "Proverbs", fr: "Proverbes", de: "Sprüche", cop: "Ⲡⲁⲣⲟⲓⲙⲓⲁⲓ", ch: 31 },
        { id: "ecc", ar: "جامعة", en: "Ecclesiastes", fr: "Ecclésiaste", de: "Prediger", cop: "Ⲉⲕⲕⲗⲏⲥⲓⲁⲥⲧⲏⲥ", ch: 12 },
        { id: "isa", ar: "إشعياء", en: "Isaiah", fr: "Ésaïe", de: "Jesaja", cop: "Ⲏⲥⲁⲓⲁⲥ", ch: 66 },
        { id: "jer", ar: "إرميا", en: "Jeremiah", fr: "Jérémie", de: "Jeremia", cop: "Ⲓⲉⲣⲉⲙⲓⲁⲥ", ch: 52 },
        { id: "dan", ar: "دانيال", en: "Daniel", fr: "Daniel", de: "Daniel", cop: "Ⲇⲁⲛⲓⲏⲗ", ch: 12 },
    ],
    new: [
        { id: "mat", ar: "متى", en: "Matthew", fr: "Matthieu", de: "Matthäus", cop: "Ⲙⲁⲧⲑⲁⲓⲟⲥ", ch: 28 },
        { id: "mar", ar: "مرقس", en: "Mark", fr: "Marc", de: "Markus", cop: "Ⲙⲁⲣⲕⲟⲥ", ch: 16 },
        { id: "luk", ar: "لوقا", en: "Luke", fr: "Luc", de: "Lukas", cop: "Ⲗⲟⲩⲕⲁⲥ", ch: 24 },
        { id: "joh", ar: "يوحنا", en: "John", fr: "Jean", de: "Johannes", cop: "Ⲓⲱϩⲁⲛⲛⲏⲥ", ch: 21 },
        { id: "act", ar: "أعمال الرسل", en: "Acts", fr: "Actes", de: "Apostelgeschichte", cop: "Ⲡⲣⲁⲝⲓⲥ", ch: 28 },
        { id: "rom", ar: "رومية", en: "Romans", fr: "Romains", de: "Römer", cop: "Ⲣⲱⲙⲁⲓⲟⲓ", ch: 16 },
        { id: "1co", ar: "كورنثوس الأولى", en: "1 Corinthians", fr: "1 Corinthiens", de: "1 Korinther", cop: "Ⲁ Ⲕⲟⲣⲓⲛⲑⲓⲟⲓ", ch: 16 },
        { id: "2co", ar: "كورنثوس الثانية", en: "2 Corinthians", fr: "2 Corinthiens", de: "2 Korinther", cop: "Ⲃ Ⲕⲟⲣⲓⲛⲑⲓⲟⲓ", ch: 13 },
        { id: "gal", ar: "غلاطية", en: "Galatians", fr: "Galates", de: "Galater", cop: "Ⲅⲁⲗⲁⲧⲁⲓ", ch: 6 },
        { id: "eph", ar: "أفسس", en: "Ephesians", fr: "Éphésiens", de: "Epheser", cop: "Ⲉⲫⲉⲥⲓⲟⲓ", ch: 6 },
        { id: "phi", ar: "فيلبي", en: "Philippians", fr: "Philippiens", de: "Philipper", cop: "Ⲫⲓⲗⲓⲡⲡⲓⲥⲓⲟⲓ", ch: 4 },
        { id: "col", ar: "كولوسي", en: "Colossians", fr: "Colossiens", de: "Kolosser", cop: "Ⲕⲟⲗⲟⲥⲥⲁⲓⲟⲓ", ch: 4 },
        { id: "1th", ar: "تسالونيكي الأولى", en: "1 Thessalonians", fr: "1 Thessaloniciens", de: "1 Thessalonicher", cop: "Ⲁ Ⲑⲉⲥⲥⲁⲗⲟⲛⲓⲕⲓⲥ", ch: 5 },
        { id: "heb", ar: "عبرانيين", en: "Hebrews", fr: "Hébreux", de: "Hebräer", cop: "Ⲉⲃⲣⲁⲓⲟⲓ", ch: 13 },
        { id: "jam", ar: "يعقوب", en: "James", fr: "Jacques", de: "Jakobus", cop: "Ⲓⲁⲕⲱⲃⲟⲥ", ch: 5 },
        { id: "1pe", ar: "بطرس الأولى", en: "1 Peter", fr: "1 Pierre", de: "1 Petrus", cop: "Ⲁ Ⲡⲉⲧⲣⲟⲥ", ch: 5 },
        { id: "rev", ar: "رؤيا", en: "Revelation", fr: "Apocalypse", de: "Offenbarung", cop: "Ⲁⲡⲟⲕⲁⲗⲩⲯⲓⲥ", ch: 22 },
    ]
};

// ═══════════════════════════════════════════════════════
// I18N
// ═══════════════════════════════════════════════════════
const I18N = {
    ar: {
        appName: "ني غرافي إثؤواب", appSub: "الكتاب المقدس",
        all: "الكل", ot: "العهد القديم", nt: "العهد الجديد",
        search: "بحث", appearance: "المظهر", menu: "القائمة",
        readMode: "قراءة", settings: "الإعدادات", tafsir: "التفسير",
        loading: "جاري التحميل…", searchPrompt: "اكتب للبحث في الكتاب المقدس", noResults: "لا توجد نتائج",
        read: "قراءة", selectText: "تحديد النص", highlight: "تمييز",
        typography: "الخط", fontSize: "حجم الخط", fontStyle: "نمط الخط",
        textColor: "لون النص", theme: "المظهر", themeLight: "فاتح", themeDark: "داكن", lineHeight: "تباعد الأسطر", language: "اللغة",
        darkSchedule: "جدول الوضع الداكن", enableSchedule: "تفعيل الجدول",
        darkFrom: "الوضع الداكن من", darkTo: "حتى", cancel: "إلغاء", save: "حفظ",
        bookSearchPh: "ابحث عن سفر…", searchPh: "ابحث في الكتاب المقدس…",
        chapters: "أصحاحات", chapter: "أصحاح", verse: "آية", swipeHint: "اسحب لليسار أو اليمين لتغيير الأصحاح", chapterNavigation: "تنقل الأصحاح",
        highlightDone: "تم التمييز", copied: "تم النسخ",
        oldTestament: "العهد القديم", newTestament: "العهد الجديد",
        focusOn: "تم تفعيل وضع التركيز", focusOff: "تم إيقاف وضع التركيز",
        focusOffBtn: "إيقاف التركيز",
    },
    en: {
        appName: "Ni Grafi Ethowab", appSub: "The Holy Bible",
        all: "All", ot: "Old Testament", nt: "New Testament",
        search: "Search", appearance: "Appearance", menu: "Menu",
        readMode: "Read", settings: "Settings", tafsir: "Commentary",
        loading: "Loading…", searchPrompt: "Type to search the Bible", noResults: "No results",
        read: "Read", selectText: "Select Text", highlight: "Highlight",
        typography: "Typography", fontSize: "Font Size", fontStyle: "Font Style",
        textColor: "Text Color", theme: "Theme", themeLight: "Light", themeDark: "Dark", lineHeight: "Line Spacing", language: "Language",
        darkSchedule: "Dark Mode Schedule", enableSchedule: "Enable Schedule",
        darkFrom: "Dark mode from", darkTo: "Until", cancel: "Cancel", save: "Save",
        bookSearchPh: "Search books…", searchPh: "Search the Bible…",
        chapters: "chapters", chapter: "Chapter", verse: "Verse", swipeHint: "Swipe left or right to change chapters", chapterNavigation: "Chapter navigation",
        highlightDone: "Highlighted", copied: "Copied",
        oldTestament: "Old Testament", newTestament: "New Testament",
        deuteroTestament: "Deuterocanonical",
        focusOn: "Focus mode on", focusOff: "Focus mode off",
        focusOffBtn: "Exit focus",
    },
    fr: {
        appName: "Les Saintes Écritures", appSub: "La Sainte Bible",
        all: "Tout", ot: "Ancien Testament", nt: "Nouveau Testament",
        search: "Rechercher", appearance: "Apparence", menu: "Menu",
        readMode: "Lecture", settings: "Paramètres", tafsir: "Commentaire",
        loading: "Chargement…", searchPrompt: "Rechercher dans la Bible", noResults: "Aucun résultat",
        read: "Lire", selectText: "Sélectionner", highlight: "Surligner",
        typography: "Typographie", fontSize: "Taille police", fontStyle: "Style police",
        textColor: "Couleur texte", theme: "Thème", themeLight: "Clair", themeDark: "Sombre", lineHeight: "Interligne", language: "Langue",
        darkSchedule: "Planifier mode sombre", enableSchedule: "Activer le planning",
        darkFrom: "Mode sombre de", darkTo: "Jusqu'à", cancel: "Annuler", save: "Enregistrer",
        bookSearchPh: "Chercher un livre…", searchPh: "Rechercher dans la Bible…",
        chapters: "chapitres", chapter: "Chapitre", verse: "Verset", swipeHint: "Faites glisser à gauche ou à droite pour changer de chapitre", chapterNavigation: "Navigation des chapitres",
        highlightDone: "Surligné", copied: "Copié",
        oldTestament: "Ancien Testament", newTestament: "Nouveau Testament",
        deuteroTestament: "Déutérocanoniques",
        focusOn: "Mode focus activé", focusOff: "Mode focus désactivé",
        focusOffBtn: "Quitter le focus",
    },
    de: {
        appName: "Die Heiligen Schriften", appSub: "Die Heilige Bibel",
        all: "Alle", ot: "Altes Testament", nt: "Neues Testament",
        search: "Suchen", appearance: "Erscheinungsbild", menu: "Menü",
        readMode: "Lesen", settings: "Einstellungen", tafsir: "Kommentar",
        loading: "Laden…", searchPrompt: "In der Bibel suchen", noResults: "Keine Ergebnisse",
        read: "Lesen", selectText: "Text auswählen", highlight: "Markieren",
        typography: "Typografie", fontSize: "Schriftgröße", fontStyle: "Schriftstil",
        textColor: "Textfarbe", theme: "Design", themeLight: "Hell", themeDark: "Dunkel", lineHeight: "Zeilenabstand", language: "Sprache",
        darkSchedule: "Dunkel-Modus Zeitplan", enableSchedule: "Zeitplan aktivieren",
        darkFrom: "Dunkelmodus von", darkTo: "Bis", cancel: "Abbrechen", save: "Speichern",
        bookSearchPh: "Buch suchen…", searchPh: "In der Bibel suchen…",
        chapters: "Kapitel", chapter: "Kapitel", verse: "Vers", swipeHint: "Wischen Sie nach links oder rechts, um Kapitel zu wechseln", chapterNavigation: "Kapitelnavigation",
        highlightDone: "Markiert", copied: "Kopiert",
        oldTestament: "Altes Testament", newTestament: "Neues Testament",
        deuteroTestament: "Deuterokanonische Bücher",
        focusOn: "Fokus-Modus an", focusOff: "Fokus-Modus aus",
        focusOffBtn: "Focus beenden",
    },
    cop: {
        appName: "ⲛⲓⲅⲣⲁⲫⲏ ⲉⲑⲟⲩⲁⲁⲃ", appSub: "Ⲡⲓϫⲱⲙ ⲛ̀ⲛⲓⲁⲅⲓⲟⲥ",
        all: "Ⲧⲏⲣ", ot: "Ⲡⲓⲛⲁϩⲃⲉⲥ", nt: "Ⲫⲓⲃⲉⲣⲓ",
        search: "Ϣⲓⲛⲓ", appearance: "Ⲡⲓⲟⲩⲟⲉⲓⲟⲩ", menu: "Ⲧⲁⲡⲁ",
        readMode: "ⲱϣ", settings: "Ⲛⲓϩⲱⲃ", tafsir: "Ⲡⲓϯⲃⲏⲥ",
        loading: "Ⲉⲣⲉ…", searchPrompt: "Ϣⲓⲛⲓ ϧⲉⲛ", noResults: "Ⲙⲉⲧⲉⲧⲁⲧⲉⲛⲛⲁⲟⲩⲱⲙ",
        read: "ⲱϣ", selectText: "Ⲥⲉⲡⲥⲓ", highlight: "Ⲁⲧⲥⲁϧ",
        typography: "Ⲡⲓⲥϧⲁⲓ", fontSize: "Ⲛⲓϣⲓ", fontStyle: "Ⲡⲓⲧⲩⲡⲟⲥ",
        textColor: "Ⲡⲓϭⲣⲱⲙ", theme: "Ⲡⲓⲥϧⲟⲓ", themeLight: "Ⲡⲓⲙⲁⲣⲓ", themeDark: "Ⲡⲓⲛⲟⲩⲧ", lineHeight: "Ⲡⲓⲕⲉ", language: "Language",
        darkSchedule: "Ⲡⲓⲕⲁϣ", enableSchedule: "Ⲁⲣⲓⲧⲉⲛ",
        darkFrom: "Ϧⲉⲛ", darkTo: "Ϣⲁ", cancel: "Ⲁⲧⲁⲕⲟ", save: "Ⲁⲣⲓϭⲱⲛⲧ",
        bookSearchPh: "Ϣⲓⲛⲓ…", searchPh: "Ϣⲓⲛⲓ ϧⲉⲛ Ⲡⲓϫⲱⲙ…",
        chapters: "Ⲛⲓⲕⲉⲫⲁⲗⲁⲓⲟⲛ", chapter: "Ⲕⲉⲫⲁⲗⲁⲓⲟⲛ", verse: "Ⲥⲧⲓⲭⲟⲥ", swipeHint: "Swipe left or right to change chapters", chapterNavigation: "Chapter navigation",
        highlightDone: "Ⲁⲧⲥⲁϧ", copied: "Ⲁⲛⲁϩⲧⲉϥ",
        oldTestament: "Ⲡⲓⲛⲁϩⲃⲉⲥ", newTestament: "Ⲫⲓⲃⲉⲣⲓ",
        deuteroTestament: "Ⲁⲡⲟⲕⲣⲩⲫⲁ",
        focusOn: "Ⲡⲓⲕⲁϩ on", focusOff: "Ⲡⲓⲕⲁϩ off",
    }
};

// ═══════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════
let state = {
    lang: "ar",
    theme: "light",
    testament: "all",
    book: "gen",
    chapter: 1,
    view: "chapters", // "books"|"chapters"|"verses"
    fontSizePx: 18,
    fontFamily: "amiri",
    lineHeight: 1.9,
    textColor: "",
    highlights: {},      // key: "bookId_ch_v"
    selectedVerse: null,
    activeVerse: null,
    readingMode: false,
    focusMode: false,
    translation: "van_dyck",
};
function getBook() { return [...BOOKS.old, ...(BOOKS.deutero || []), ...BOOKS.new].find(b => b.id === state.book) }
function getT(key) { return (I18N[state.lang] || I18N.ar)[key] || key }
function bookName(b) { return b[state.lang] || b.ar }

// ═══════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════
function init() {
    buildBookList();
    renderView();
    applyLang();
    applyTheme();
    bindEvents();
}

// ═══════════════════════════════════════════════════════
// BOOK LIST
// ═══════════════════════════════════════════════════════
function buildBookList(filter = "") {
    const container = document.getElementById("bookList");
    const fl = filter.toLowerCase();
    let html = "";
    const groups = [
        { key: "old", label: getT("oldTestament"), books: BOOKS.old },
        { key: "deutero", label: getT("deuteroTestament"), books: BOOKS.deutero || [] },
        { key: "new", label: getT("newTestament"), books: BOOKS.new }
    ];
    groups.forEach(g => {
        if (state.testament !== "all" && state.testament !== g.key) return;
        const visible = g.books.filter(b => {
            const name = bookName(b);
            return !fl || (
                name.toLowerCase().includes(fl) ||
                (b.ar && b.ar.toLowerCase().includes(fl)) ||
                (b.en && b.en.toLowerCase().includes(fl)) ||
                (b.fr && b.fr.toLowerCase().includes(fl)) ||
                (b.de && b.de.toLowerCase().includes(fl)) ||
                (b.cop && b.cop.toLowerCase().includes(fl))
            );
        });
        if (!visible.length) return;
        html += `<div class="testament-group"><div class="testament-header">${g.label}</div>`;
        visible.forEach(b => {
            html += `<div class="book-item${b.id === state.book ? ' active' : ''}" data-book="${b.id}">
        <span>${bookName(b)}</span>
        <span class="book-chapters">${b.ch} ${getT("chapters")}</span>
      </div>`;
        });
        html += "</div>";
    });
    container.innerHTML = html || `<div style="padding:1.5rem;text-align:center;color:var(--text-muted);font-size:0.85rem">لا توجد نتائج</div>`;
    container.querySelectorAll(".book-item").forEach(el => {
        el.addEventListener("click", () => {
            state.book = el.dataset.book; state.chapter = 1; state.view = "chapters";
            buildBookList(filter); renderView();
            if (window.innerWidth <= 768) closeMobileSidebar();
        });
    });
}

// ═══════════════════════════════════════════════════════
// RENDER
// ═══════════════════════════════════════════════════════
function renderView() {
    if (state.view === "chapters") renderChapters();
    else renderVerses();
    updateDocTitle();
}
function navigateChapterByDirection(direction) {
    const isRtl = document.documentElement.dir === "rtl";
    const delta = direction === "left" ? (isRtl ? 1 : -1) : (isRtl ? -1 : 1);
    changeChapter(delta);
}
function changeChapter(delta) {
    const bk = getBook();
    if (!bk) return;
    const next = state.chapter + delta;
    if (next < 1 || next > bk.ch) return;
    state.chapter = next;
    state.view = "verses";
    renderView();
}
function renderChapters() {
    const bk = getBook();
    if (!bk) return;
    const inner = document.getElementById("readerInner");
    let btns = "";
    for (let i = 1; i <= bk.ch; i++) {
        btns += `<button class="ch-btn${i === state.chapter ? ' active' : ''}" data-ch="${i}">${i}</button>`;
    }
    inner.innerHTML = `
    <div style="margin-bottom:1.5rem">
      <div style="font-family:'Amiri',serif;font-size:1.8rem;font-weight:700;color:var(--accent);margin-bottom:0.25rem">${bookName(bk)}</div>
      <div style="font-size:0.8rem;color:var(--text-muted)">${bk.ch} ${getT("chapters")}</div>
    </div>
    <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:0.75rem;letter-spacing:0.05em">${getT("chapter").toUpperCase()}</div>
    <div class="chapter-grid">${btns}</div>
  `;
    inner.querySelectorAll(".ch-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            state.chapter = parseInt(btn.dataset.ch);
            state.view = "verses"; renderView();
        });
    });
}
function renderVerses() {
    const bk = getBook();
    if (!bk) return;
    const key = `${state.book}_${state.chapter}`;
    const verses = VERSES[key] || generateSampleVerses(state.chapter);
    const inner = document.getElementById("readerInner");
    const isRtl = document.documentElement.dir === "rtl";
    let vhtml = "";
    verses.forEach(v => {
        const vkey = `${state.book}_${state.chapter}_${v.v}`;
        const isHL = state.highlights[vkey] === "highlight";
        const isSel = state.highlights[vkey] === "select";
        const isRead = state.highlights[vkey] === "read";
        let cls = isHL ? " highlighted" : isSel ? " selected" : isRead ? " reading-active" : "";
        const tone = v.tone ? ` data-tone="${v.tone}"` : "";
        const txt = getVerseText(v);
        vhtml += `<div class="verse-block${cls}" data-vkey="${vkey}" data-v="${v.v}"${tone}>
      <span class="verse-num">${v.v}</span>
      <span class="verse-text">${txt}</span>
    </div>`;
    });
    inner.innerHTML = `
    <div class="chapter-nav" aria-label="${getT('chapterNavigation') || 'Chapter navigation'}">
      <button class="chapter-nav-btn" id="chapterPrevBtn" aria-label="${isRtl ? 'Next chapter' : 'Previous chapter'}">
        <i class="fas fa-chevron-left"></i>
      </button>
      <div class="chapter-title-block">
        <div class="chapter-book-name">${bookName(bk)}</div>
        <div class="chapter-number">${state.chapter}</div>
        <div class="chapter-select" id="chapterSelectLink"><i class="fas fa-th"></i> ${getT("chapters")}</div>
        <div class="chapter-swipe-hint">${getT("swipeHint")}</div>
      </div>
      <button class="chapter-nav-btn" id="chapterNextBtn" aria-label="${isRtl ? 'Previous chapter' : 'Next chapter'}">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>
    <div class="verses-container" dir="${isRtl ? 'rtl' : 'ltr'}" id="versesContainer">${vhtml}</div>
  `;
    document.getElementById("chapterSelectLink")?.addEventListener("click", () => { state.view = "chapters"; renderView() });
    const prevBtn = document.getElementById("chapterPrevBtn");
    const nextBtn = document.getElementById("chapterNextBtn");
    const canGoPrev = isRtl ? state.chapter < bk.ch : state.chapter > 1;
    const canGoNext = isRtl ? state.chapter > 1 : state.chapter < bk.ch;
    if (prevBtn) {
        prevBtn.disabled = !canGoPrev;
        prevBtn.addEventListener("click", () => navigateChapterByDirection("left"));
    }
    if (nextBtn) {
        nextBtn.disabled = !canGoNext;
        nextBtn.addEventListener("click", () => navigateChapterByDirection("right"));
    }
    attachChapterSwipeGestures(document.getElementById("versesContainer"));
    document.querySelectorAll(".verse-block").forEach(el => {
        el.addEventListener("contextmenu", e => { e.preventDefault(); showCtxMenu(e, el.dataset.vkey, el.querySelector(".verse-text").textContent) });
        el.addEventListener("click", e => {
            if (state.activeVerse === el.dataset.vkey) { state.activeVerse = null; el.classList.remove("reading-active") }
            else { document.querySelectorAll(".verse-block.reading-active").forEach(b => b.classList.remove("reading-active")); state.activeVerse = el.dataset.vkey; el.classList.add("reading-active") }
        });
    });
    applyFontSettings();
}
function attachChapterSwipeGestures(container) {
    if (!container) return;
    const isRtl = document.documentElement.dir === "rtl";
    let isPointerActive = false;
    let startX = 0;
    let startY = 0;
    const threshold = 70;

    const onPointerDown = e => {
        if (e.pointerType !== "touch") return;
        isPointerActive = true;
        startX = e.clientX;
        startY = e.clientY;
        container.setPointerCapture(e.pointerId);
    };

    const onPointerMove = e => {
        if (!isPointerActive) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
            e.preventDefault();
        }
    };

    const onPointerUp = e => {
        if (!isPointerActive) return;
        isPointerActive = false;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const logicalDx = isRtl ? -dx : dx;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > threshold) {
            const bk = getBook();
            if (logicalDx < 0 && state.chapter < bk.ch) {
                state.chapter++;
                renderView();
            } else if (logicalDx > 0 && state.chapter > 1) {
                state.chapter--;
                renderView();
            }
        }
        if (e.pointerId) container.releasePointerCapture(e.pointerId);
    };

    container.addEventListener("pointerdown", onPointerDown, { passive: false });
    container.addEventListener("pointermove", onPointerMove, { passive: false });
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointercancel", () => { isPointerActive = false; });
}
function getVerseText(v) {
    // Returns the text based on current state.lang.
    // Falls back to any available language if the selected one is missing.
    return v[state.lang] || v.text || v.ar || v.en || v.fr || v.de || v.cop || "";
}
function getTafsirKeyForLang() {
    const map = { ar: "tafsir", en: "tafsirEn", fr: "tafsirFr", de: "tafsirDe", cop: "tafsirCop" };
    return map[state.lang] || "tafsir";
}
function getTafsirPrompt(verseText) {
    switch (state.lang) {
        case "en":
            return `You are a Bible commentator. Provide a concise English commentary for this verse (5-8 sentences), including theological and spiritual context:\n\n"${verseText}"\n\nVerse: ${verseText}`;
        case "fr":
            return `Vous êtes un commentateur biblique. Fournissez un commentaire concis en français pour ce verset (5 à 8 phrases), en incluant le contexte théologique et spirituel:\n\n"${verseText}"\n\nVerset: ${verseText}`;
        case "de":
            return `Sie sind ein Bibelkommentator. Geben Sie einen kurzen deutschen Kommentar zu diesem Vers um (5-8 Sätze), einschließlich des theologischen und geistlichen Kontexts:\n\n"${verseText}"\n\nVers: ${verseText}`;
        case "cop":
            return `You are a Bible commentator. Provide a concise English commentary for this verse (5-8 sentences), including theological and spiritual context:\n\n"${verseText}"\n\nVerse: ${verseText}`;
        case "ar":
        default:
            return `أنت مفسّر للكتاب المقدس. قدّم تفسيرًا موجزًا وعميقًا بالعربية لهذه الآية الكريمة (5-8 جمل)، مع الإشارة إلى السياق اللاهوتي والروحي:\n\n"${verseText}"\n\nالآية: ${verseText}`;
    }
}
function generateSampleVerses(ch) {
    const count = Math.floor(Math.random() * 15) + 8;
    const sample = [];
    for (let i = 1; i <= count; i++) {
        sample.push({ v: i, text: `[نص الآية ${i} من الأصحاح ${ch}]`, en: `[Verse ${i} of chapter ${ch}]` });
    }
    return sample;
}
function getVerseByKey(vkey) {
    for (const key in VERSES) {
        const verse = VERSES[key].find(v => `${key}_${v.v}` === vkey);
        if (verse) return verse;
    }
    return null;
}
function updateDocTitle() {
    const bk = getBook();
    document.title = `${bookName(bk)} ${state.chapter} – ${getT("appName")}`;
}

// ═══════════════════════════════════════════════════════
// APPLY SETTINGS
// ═══════════════════════════════════════════════════════
function applyFontSettings() {
    const root = document.documentElement;
    root.style.setProperty("--font-verse-size", state.fontSizePx + "px");
    const fontMap = { "amiri": "'Amiri',serif", "lora": "'Lora',serif", "libre": "'Libre Baskerville',serif", "system": "serif" };
    root.style.setProperty("--font-reading", fontMap[state.fontFamily] || "'Amiri',serif");
    document.querySelectorAll(".verse-text").forEach(el => el.style.lineHeight = state.lineHeight);
    if (state.textColor) {
        root.style.setProperty("--text-color-custom", state.textColor);
    }
}
function updateFontOptions() {
    const fontGroups = {
        ar: ["amiri", "system"],
        cop: ["amiri", "system"],
        default: ["lora", "libre", "system"]
    };
    const allowed = fontGroups[state.lang] || fontGroups.default;
    const options = document.querySelectorAll(".style-option[data-font]");
    options.forEach(el => {
        const font = el.dataset.font;
        const visible = allowed.includes(font);
        el.style.display = visible ? "flex" : "none";
        el.classList.toggle("active", visible && font === state.fontFamily);
    });
    if (!allowed.includes(state.fontFamily)) {
        state.fontFamily = allowed[0];
        applyFontSettings();
    }
}
function applyLang() {
    const l = state.lang;
    const isRtl = l === "ar";
    document.documentElement.lang = l;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    document.getElementById("appTitle").textContent = getT("appName");
    document.getElementById("appSubtitle").textContent = getT("appSub");
    document.getElementById("langLabel").textContent = { ar: "العربية", en: "English", fr: "Français", de: "Deutsch", cop: "ⲕⲉⲙⲉ" }[l] || "العربية";
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const k = el.dataset.i18n; const t = getT(k);
        if (t && el.tagName !== "INPUT") el.textContent = t;
    });
    document.querySelectorAll("[data-i18n-title]").forEach(el => {
        const k = el.dataset.i18nTitle; const t = getT(k);
        if (t) el.title = t;
    });
    document.querySelectorAll("[data-lang-opt]").forEach(el => {
        el.classList.toggle("active", el.dataset.langOpt === l);
    });
    const bSearch = document.getElementById("bookSearch");
    if (bSearch) bSearch.placeholder = getT("bookSearchPh");
    const sInput = document.getElementById("searchInput");
    if (sInput) sInput.placeholder = getT("searchPh");
    updateFontOptions();
    buildBookList();
    renderView();
}
function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeBtn");
    btn.innerHTML = state.theme === "dark" ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    document.querySelectorAll("[data-theme-opt]").forEach(el => {
        el.classList.toggle("active", el.dataset.themeOpt === state.theme);
    });
}

// ═══════════════════════════════════════════════════════
// SEARCH
// ═══════════════════════════════════════════════════════
function performSearch(q) {
    const results = document.getElementById("searchResults");
    if (!q.trim()) { results.innerHTML = `<div class="search-empty">${getT("searchPrompt")}</div>`; return }
    const fl = q.toLowerCase();
    let found = [];
    const allBooks = [...BOOKS.old, ...(BOOKS.deutero || []), ...BOOKS.new];
    allBooks.forEach(bk => {
        Object.keys(VERSES).forEach(key => {
            const [bid, ch] = key.split("_");
            if (bid !== bk.id) return;
            VERSES[key].forEach(v => {
                const txt = [v.ar, v.en, v.fr, v.de, v.cop, v.text].filter(Boolean).join("|").toLowerCase();
                if (txt.includes(fl)) {
                    found.push({ book: bk, ch: parseInt(ch), v: v.v, text: getVerseText(v), key });
                }
            });
        });
        const bname = bookName(bk).toLowerCase();
        if (bname.includes(fl) && !found.find(f => f.book.id === bk.id && f.ch === 1 && f.isBook)) {
            found.unshift({ book: bk, ch: 1, v: null, text: "", key: `${bk.id}_1`, isBook: true });
        }
    });
    if (!found.length) { results.innerHTML = `<div class="search-empty">${getT("noResults")}</div>`; return }
    let html = "";
    found.slice(0, 30).forEach(f => {
        if (f.isBook) {
            html += `<div class="search-result-item" data-book="${f.book.id}" data-ch="1">
        <div class="search-result-ref">📖 ${bookName(f.book)}</div>
      </div>`;
        } else {
            const hl = f.text.replace(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"), "<mark>$1</mark>");
            html += `<div class="search-result-item" data-book="${f.book.id}" data-ch="${f.ch}" data-v="${f.v}">
        <div class="search-result-ref">${bookName(f.book)} ${f.ch}:${f.v}</div>
        <div class="search-result-text">${hl}</div>
      </div>`;
        }
    });
    results.innerHTML = html;
    results.querySelectorAll(".search-result-item").forEach(el => {
        el.addEventListener("click", () => {
            state.book = el.dataset.book; state.chapter = parseInt(el.dataset.ch);
            state.view = "verses"; closeSearch(); renderView(); buildBookList();
        });
    });
}

// ═══════════════════════════════════════════════════════
// CONTEXT MENU
// ═══════════════════════════════════════════════════════
let ctxVkey = null, ctxText = null;
function showCtxMenu(e, vkey, text) {
    ctxVkey = vkey; ctxText = text;
    const menu = document.getElementById("ctxMenu");
    menu.classList.add("open");
    let x = e.clientX, y = e.clientY;
    const mw = 180, mh = 160;
    if (x + mw > window.innerWidth) x = window.innerWidth - mw - 8;
    if (y + mh > window.innerHeight) y = window.innerHeight - mh - 8;
    menu.style.left = x + "px"; menu.style.top = y + "px";
}
function closeCtxMenu() { document.getElementById("ctxMenu").classList.remove("open"); ctxVkey = null }

// ═══════════════════════════════════════════════════════
// TAFSIR
// ═══════════════════════════════════════════════════════
async function openTafsir(vkey, verseText) {
    const panel = document.getElementById("tafsirPanel");
    const vEl = document.getElementById("tafsirVerse");
    const content = document.getElementById("tafsirContent");
    const loading = document.getElementById("tafsirLoading");
    const verse = getVerseByKey(vkey);
    const storedTafsir = verse?.[getTafsirKeyForLang()] || verse?.tafsir || verse?.tafsirEn || verse?.tafsirFr || verse?.tafsirDe || verse?.tafsirCop;

    panel.classList.add("open");
    vEl.textContent = verseText || getVerseText(verse || {});
    content.innerHTML = "";

    if (!verse) {
        loading.style.display = "none";
        content.innerHTML = `<div style="padding:1rem;color:var(--text-muted);font-size:0.85rem">${state.lang === "ar" ? "لم يتم العثور على الآية." : "Verse not found."}</div>`;
        return;
    }

    if (storedTafsir) {
        loading.style.display = "none";
        content.innerHTML = `<div style="padding:0.5rem 0;line-height:2;font-family:'Lora',serif;font-size:0.9rem;color:var(--text-secondary)">${storedTafsir}</div>`;
        return;
    }

    loading.style.display = "none";
    content.innerHTML = `<div style="padding:1rem;color:var(--text-muted);font-size:0.85rem">${state.lang === "ar" ? "التفسير غير متوفر بعد لهذه اللغة." : "Commentary is not available yet for this language."}</div>`;
    return;
}

// ═══════════════════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════════════════
function updateFocusControls() {
    const offBtn = document.getElementById("focusModeOffBtn");
    const onBtn = document.getElementById("focusModeBtn");
    if (!offBtn || !onBtn) return;
    offBtn.disabled = !state.focusMode;
    offBtn.classList.toggle("disabled", !state.focusMode);
    onBtn.classList.toggle("active", state.focusMode);
}

function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2200);
}

// ═══════════════════════════════════════════════════════
// PANELS
// ═══════════════════════════════════════════════════════
function openSearch() { document.getElementById("searchOverlay").classList.add("open"); setTimeout(() => document.getElementById("searchInput").focus(), 100) }
function closeSearch() { document.getElementById("searchOverlay").classList.remove("open") }
function toggleSettings() {
    const p = document.getElementById("settingsPanel");
    p.classList.toggle("open");
    document.getElementById("overlayDim").classList.toggle("show", p.classList.contains("open"));
}
function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("mobile-open");
    document.getElementById("overlayDim").classList.remove("show");
}
function closeMobileMenu() {
    document.getElementById("mobileMenu").classList.remove("open");
}
function toggleMobileMenu() {
    const menu = document.getElementById("mobileMenu");
    menu.classList.toggle("open");
}

// ═══════════════════════════════════════════════════════
// EVENTS
// ═══════════════════════════════════════════════════════
function bindEvents() {
    // SEARCH
    document.getElementById("searchBtn").addEventListener("click", openSearch);
    document.getElementById("searchClose").addEventListener("click", closeSearch);
    document.getElementById("searchOverlay").addEventListener("click", e => { if (e.target === e.currentTarget) closeSearch() });
    document.getElementById("searchInput").addEventListener("input", e => performSearch(e.target.value));
    document.addEventListener("keydown", e => { if (e.key === "Escape") { closeSearch(); closeCtxMenu(); closeMobileMenu(); } });

    document.getElementById("mobileMenuToggle").addEventListener("click", e => {
        e.stopPropagation();
        toggleMobileMenu();
    });
    document.getElementById("mobileSearchBtn").addEventListener("click", () => { closeMobileMenu(); openSearch(); });
    document.getElementById("mobileLangBtn").addEventListener("click", e => {
        e.stopPropagation();
        closeMobileMenu();
        toggleSettings();
    });
    document.getElementById("mobileThemeBtn").addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark"; applyTheme(); closeMobileMenu();
    });
    document.getElementById("mobileSettingsBtn").addEventListener("click", () => { closeMobileMenu(); toggleSettings(); });
    document.getElementById("mobileSidebarBtn").addEventListener("click", () => {
        document.getElementById("sidebar").classList.add("mobile-open");
        document.getElementById("overlayDim").classList.add("show");
        closeMobileMenu();
    });

    // LANG
    document.getElementById("langBtn").addEventListener("click", e => {
        e.stopPropagation();
        const dd = document.getElementById("langDropdown");
        dd.classList.toggle("open");
        if (dd.classList.contains("open")) {
            const r = e.currentTarget.getBoundingClientRect();
            dd.style.top = (r.bottom + 4) + "px";
            const isRtl = document.documentElement.dir === "rtl";
            if (isRtl) { dd.style.right = (window.innerWidth - r.right) + "px"; dd.style.left = "auto"; }
            else { dd.style.left = r.left + "px"; dd.style.right = "auto"; }
        }
    });
    document.addEventListener("click", e => {
        if (!e.target.closest("#ctxMenu")) closeCtxMenu();
        if (!e.target.closest("#mobileMenu") && !e.target.closest("#mobileMenuToggle")) closeMobileMenu();
        if (!e.target.closest("#langDropdown") && !e.target.closest("#langBtn")) {
            document.getElementById("langDropdown").classList.remove("open");
        }
    });
    document.querySelectorAll(".lang-item").forEach(el => {
        el.addEventListener("click", () => {
            state.lang = el.dataset.lang;
            document.getElementById("langDropdown").classList.remove("open");
            applyLang();
        });
    });
    document.querySelectorAll("[data-lang-opt]").forEach(el => {
        el.addEventListener("click", () => {
            document.querySelectorAll("[data-lang-opt]").forEach(e => e.classList.remove("active"));
            el.classList.add("active");
            state.lang = el.dataset.langOpt;
            applyLang();
        });
    });

    // THEME
    document.getElementById("themeBtn").addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark"; applyTheme();
    });

    // SETTINGS
    document.getElementById("settingsBtn").addEventListener("click", toggleSettings);
    document.getElementById("settingsClose").addEventListener("click", () => {
        document.getElementById("settingsPanel").classList.remove("open");
        document.getElementById("overlayDim").classList.remove("show");
    });
    document.getElementById("overlayDim").addEventListener("click", () => {
        document.getElementById("settingsPanel").classList.remove("open");
        closeMobileSidebar();
        closeMobileMenu();
        document.getElementById("overlayDim").classList.remove("show");
    });

    // FONT SIZE
    let fontSize = 18;
    document.getElementById("fontIncBtn").addEventListener("click", () => {
        if (state.fontSizePx < 32) { state.fontSizePx += 1; document.getElementById("fontSizeVal").textContent = state.fontSizePx; applyFontSettings() }
    });
    document.getElementById("fontDecBtn").addEventListener("click", () => {
        if (state.fontSizePx > 12) { state.fontSizePx -= 1; document.getElementById("fontSizeVal").textContent = state.fontSizePx; applyFontSettings() }
    });

    // FONT STYLE
    document.querySelectorAll("[data-font]").forEach(el => {
        el.addEventListener("click", () => {
            document.querySelectorAll("[data-font]").forEach(e => e.classList.remove("active"));
            el.classList.add("active"); state.fontFamily = el.dataset.font; applyFontSettings();
        });
    });

    // TEXT COLOR
    document.getElementById("textColorPicker").addEventListener("input", e => {
        state.textColor = e.target.value; applyFontSettings();
    });

    // LINE HEIGHT
    document.getElementById("lineHeightSlider").addEventListener("input", e => {
        state.lineHeight = parseFloat(e.target.value);
        document.getElementById("lineHeightVal").textContent = state.lineHeight.toFixed(1);
        applyFontSettings();
    });

    // THEME OPT
    document.querySelectorAll("[data-theme-opt]").forEach(el => {
        el.addEventListener("click", () => { state.theme = el.dataset.themeOpt; applyTheme() });
    });

    // TESTAMENT FILTER
    document.querySelectorAll("[data-testament]").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("[data-testament]").forEach(b => b.classList.remove("active"));
            btn.classList.add("active"); state.testament = btn.dataset.testament; buildBookList();
        });
    });

    // READING MODE
    document.getElementById("readModeBtn").addEventListener("click", () => {
        state.readingMode = !state.readingMode;
        document.getElementById("readModeBtn").classList.toggle("active", state.readingMode);
        const badge = document.getElementById("readingBadge");
        badge.classList.toggle("show", state.readingMode);
        document.getElementById("readingBadgeText").textContent = state.readingMode ? getT("readMode") : "";
    });

    // FOCUS MODE
    document.getElementById("focusModeBtn").addEventListener("click", () => {
        state.focusMode = !state.focusMode;
        document.body.classList.toggle("focus-mode", state.focusMode);
        updateFocusControls();
        showToast(state.focusMode ? getT("focusOn") : getT("focusOff"));
    });

    const focusModeOffBtn = document.getElementById("focusModeOffBtn");
    if (focusModeOffBtn) {
        focusModeOffBtn.addEventListener("click", () => {
            if (!state.focusMode) return;
            state.focusMode = false;
            document.body.classList.remove("focus-mode");
            updateFocusControls();
            showToast(getT("focusOff"));
        });
    }

    // SIDEBAR TOGGLE
    document.getElementById("sidebarToggle").addEventListener("click", () => {
        const s = document.getElementById("sidebar");
        if (window.innerWidth <= 768) {
            s.classList.toggle("mobile-open");
            document.getElementById("overlayDim").classList.toggle("show", s.classList.contains("mobile-open"));
        } else {
            s.classList.toggle("collapsed");
        }
    });

    // BOOK SEARCH
    document.getElementById("bookSearch").addEventListener("input", e => buildBookList(e.target.value));

    // CTX MENU
    document.getElementById("ctxRead").addEventListener("click", () => {
        if (ctxVkey) {
            document.querySelectorAll(`.verse-block[data-vkey="${ctxVkey}"]`).forEach(el => el.classList.add("reading-active"));
            state.highlights[ctxVkey] = "read";
        } closeCtxMenu();
    });
    document.getElementById("ctxSelect").addEventListener("click", () => {
        if (ctxText) {
            try { navigator.clipboard.writeText(ctxText) } catch (e) { }
            if (ctxVkey) { state.highlights[ctxVkey] = "select"; renderView() }
            showToast(getT("copied"));
        } closeCtxMenu();
    });
    document.getElementById("ctxHighlight").addEventListener("click", () => {
        if (ctxVkey) {
            state.highlights[ctxVkey] = "highlight"; renderView();
            showToast(getT("highlightDone"));
        } closeCtxMenu();
    });
    document.getElementById("ctxTafsir").addEventListener("click", () => {
        if (ctxVkey && ctxText) openTafsir(ctxVkey, ctxText);
        closeCtxMenu();
    });

    // TAFSIR CLOSE
    document.getElementById("tafsirClose").addEventListener("click", () => { document.getElementById("tafsirPanel").classList.remove("open") });
}

// Start
init();