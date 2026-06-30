"use client";

import { useState, useEffect, useCallback } from "react";
import { I18N } from "../data/i18n";
import { BOOKS } from "../data/books";
import Header from "../components/Header";
import FilterBar from "../components/FilterBar";
import Sidebar from "../components/Sidebar";
import Reader from "../components/Reader";
import SettingsPanel from "../components/SettingsPanel";
import TafsirPanel from "../components/TafsirPanel";
import SearchOverlay from "../components/SearchOverlay";
import ContextMenu from "../components/ContextMenu";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  // Core App State
  const [lang, setLang] = useState("ar");
  const [theme, setTheme] = useState("light");
  const [testament, setTestament] = useState("all");
  const [book, setBook] = useState("gen");
  const [chapter, setChapter] = useState(1);
  const [view, setView] = useState("chapters"); // "chapters" | "verses"

  // Font/Style Configurations
  const [fontSizePx, setFontSizePx] = useState(18);
  const [fontFamily, setFontFamily] = useState("amiri");
  const [lineHeight, setLineHeight] = useState(1.9);
  const [textColor, setTextColor] = useState("");

  // Highlight State (bookId_ch_v -> "highlight" | "select" | "read")
  const [highlights, setHighlights] = useState({});

  // Active / Selected Verse keys
  const [activeVerse, setActiveVerse] = useState(null);

  // Modes
  const [readingMode, setReadingMode] = useState(false);
  const [focusMode, setFocusMode] = useState(false);

  // Panels visibility
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isTafsirOpen, setIsTafsirOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Tafsir Verse details
  const [tafsirVerseKey, setTafsirVerseKey] = useState(null);
  const [tafsirVerseText, setTafsirVerseText] = useState("");

  // Context Menu State
  const [ctxMenu, setCtxMenu] = useState({
    isOpen: false,
    x: 0,
    y: 0,
    verseKey: null,
    verseText: "",
  });

  // Responsive Layout detection
  const [isMobile, setIsMobile] = useState(false);

  // Toast Notification state
  const [toastMessage, setToastMessage] = useState("");

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
  }, []);

  // Hydration and loading settings from localStorage
  useEffect(() => {
    setIsMounted(true);

    const savedLang = localStorage.getItem("bible_lang");
    if (savedLang) setLang(savedLang);

    const savedTheme = localStorage.getItem("bible_theme");
    if (savedTheme) setTheme(savedTheme);

    const savedBook = localStorage.getItem("bible_book");
    if (savedBook) setBook(savedBook);

    const savedChapter = localStorage.getItem("bible_chapter");
    if (savedChapter) setChapter(parseInt(savedChapter));

    const savedView = localStorage.getItem("bible_view");
    if (savedView) setView(savedView);

    const savedFontSize = localStorage.getItem("bible_font_size");
    if (savedFontSize) setFontSizePx(parseInt(savedFontSize));

    const savedFontFamily = localStorage.getItem("bible_font_family");
    if (savedFontFamily) setFontFamily(savedFontFamily);

    const savedLineHeight = localStorage.getItem("bible_line_height");
    if (savedLineHeight) setLineHeight(parseFloat(savedLineHeight));

    const savedTextColor = localStorage.getItem("bible_text_color");
    if (savedTextColor) setTextColor(savedTextColor);

    const savedHighlights = localStorage.getItem("bible_highlights");
    if (savedHighlights) {
      try {
        setHighlights(JSON.parse(savedHighlights));
      } catch (e) {
        console.error("Error parsing highlights", e);
      }
    }

    // Responsive setup
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Save configurations to localStorage when changed
  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("bible_lang", lang);
  }, [lang, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("bible_theme", theme);
  }, [theme, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("bible_book", book);
  }, [book, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("bible_chapter", chapter.toString());
  }, [chapter, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("bible_view", view);
  }, [view, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("bible_font_size", fontSizePx.toString());
  }, [fontSizePx, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("bible_font_family", fontFamily);
  }, [fontFamily, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("bible_line_height", lineHeight.toString());
  }, [lineHeight, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("bible_text_color", textColor);
  }, [textColor, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("bible_highlights", JSON.stringify(highlights));
  }, [highlights, isMounted]);

  // Apply visual settings to document root
  useEffect(() => {
    if (!isMounted) return;
    const isRtl = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [lang, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    document.body.classList.toggle("focus-mode", focusMode);
  }, [focusMode, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    const root = document.documentElement;
    root.style.setProperty("--font-verse-size", `${fontSizePx}px`);

    const fontMap = {
      amiri: "'Amiri', serif",
      lora: "'Lora', serif",
      libre: "'Libre Baskerville', serif",
      system: "serif",
    };
    root.style.setProperty("--font-reading", fontMap[fontFamily] || "'Amiri', serif");
    root.style.setProperty("--text-color-custom", textColor || "inherit");
  }, [fontSizePx, fontFamily, textColor, isMounted]);

  // Handle Font Family Fallback based on Language
  useEffect(() => {
    if (!isMounted) return;
    const fontGroups = {
      ar: ["amiri", "system"],
      cop: ["amiri", "system"],
      default: ["lora", "libre", "system"],
    };
    const allowedFonts = fontGroups[lang] || fontGroups.default;
    if (!allowedFonts.includes(fontFamily)) {
      setFontFamily(allowedFonts[0]);
    }
  }, [lang, fontFamily, isMounted]);

  // Toast auto-clear
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage("");
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // I18n helper
  const getT = useCallback(
    (key) => {
      return (I18N[lang] || I18N.ar)[key] || key;
    },
    [lang]
  );

  // Dynamic Document Title
  useEffect(() => {
    const activeBook = [...BOOKS.old, ...BOOKS.new].find((b) => b.id === book);
    const bname = activeBook ? activeBook[lang] || activeBook.ar : "";
    document.title = `${bname} ${chapter} – ${getT("appName")}`;
  }, [book, chapter, lang, getT]);

  // Selectors
  const handleSelectBook = (bookId) => {
    setBook(bookId);
    setChapter(1);
    setView("chapters");
    setActiveVerse(null);
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  };

  const handleSelectSearchResult = (bookId, chNum, vNum) => {
    setBook(bookId);
    setChapter(chNum);
    setView("verses");
    setIsSearchOpen(false);
    setIsMobileSidebarOpen(false);

    if (vNum !== null) {
      const vkey = `${bookId}_${chNum}_${vNum}`;
      setActiveVerse(vkey);
      // Wait for DOM render, then scroll to verse
      setTimeout(() => {
        const el = document.querySelector(`.verse-block[data-vkey="${vkey}"]`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 300);
    }
  };

  // Context Menu handlers
  const handleRightClickVerse = (e, verseKey, verseText) => {
    setCtxMenu({
      isOpen: true,
      x: e.clientX,
      y: e.clientY,
      verseKey,
      verseText,
    });
  };

  const handleContextMenuAction = (action) => {
    const { verseKey, verseText } = ctxMenu;
    setCtxMenu((prev) => ({ ...prev, isOpen: false }));

    if (!verseKey) return;

    if (action === "read") {
      setHighlights((prev) => ({ ...prev, [verseKey]: "read" }));
      setActiveVerse(verseKey);
    } else if (action === "select") {
      try {
        navigator.clipboard.writeText(verseText);
        showToast(getT("copied"));
      } catch (e) {
        console.error("Clipboard copy failed", e);
      }
      setHighlights((prev) => ({ ...prev, [verseKey]: "select" }));
    } else if (action === "highlight") {
      setHighlights((prev) => ({ ...prev, [verseKey]: "highlight" }));
      showToast(getT("highlightDone"));
    } else if (action === "tafsir") {
      setTafsirVerseKey(verseKey);
      setTafsirVerseText(verseText);
      setIsTafsirOpen(true);
    }
  };

  if (!isMounted) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "var(--bg-secondary)" }}>
        <div className="tafsir-spinner"></div>
      </div>
    );
  }

  return (
    <>
      <Header
        lang={lang}
        theme={theme}
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        toggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
        toggleSettings={() => setIsSettingsOpen(!isSettingsOpen)}
        openSearch={() => setIsSearchOpen(true)}
        setLang={setLang}
        getT={getT}
      />

      <FilterBar
        testament={testament}
        setTestament={setTestament}
        readingMode={readingMode}
        setReadingMode={setReadingMode}
        focusMode={focusMode}
        setFocusMode={(val) => {
          setFocusMode(val);
          showToast(val ? getT("focusOn") : getT("focusOff"));
        }}
        getT={getT}
      />

      {/* Dim Overlay when sidebar is open on mobile */}
      <AnimatePresence>
        {isMobile && isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="overlay-dim show"
            style={{ zIndex: 110 }}
          />
        )}
      </AnimatePresence>

      <div className="main" id="mainLayout">
        <Sidebar
          lang={lang}
          testament={testament}
          activeBook={book}
          isSidebarOpen={isSidebarOpen}
          isMobile={isMobile}
          onSelectBook={handleSelectBook}
          getT={getT}
        />

        <Reader
          lang={lang}
          activeBookId={book}
          activeChapter={chapter}
          view={view}
          fontSizePx={fontSizePx}
          fontFamily={fontFamily}
          lineHeight={lineHeight}
          textColor={textColor}
          highlights={highlights}
          activeVerse={activeVerse}
          setActiveVerse={setActiveVerse}
          setChapter={setChapter}
          setView={setView}
          onRightClickVerse={handleRightClickVerse}
          getT={getT}
        />

        <TafsirPanel
          isOpen={isTafsirOpen}
          onClose={() => setIsTafsirOpen(false)}
          lang={lang}
          verseKey={tafsirVerseKey}
          verseText={tafsirVerseText}
          isMobile={isMobile}
          getT={getT}
        />
      </div>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        lang={lang}
        theme={theme}
        setTheme={setTheme}
        fontSizePx={fontSizePx}
        setFontSizePx={setFontSizePx}
        fontFamily={fontFamily}
        setFontFamily={setFontFamily}
        lineHeight={lineHeight}
        setLineHeight={setLineHeight}
        textColor={textColor}
        setTextColor={setTextColor}
        getT={getT}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        lang={lang}
        onSelectResult={handleSelectSearchResult}
        getT={getT}
      />

      <AnimatePresence>
        {ctxMenu.isOpen && (
          <ContextMenu
            x={ctxMenu.x}
            y={ctxMenu.y}
            isOpen={ctxMenu.isOpen}
            onClose={() => setCtxMenu((prev) => ({ ...prev, isOpen: false }))}
            onAction={handleContextMenuAction}
            getT={getT}
          />
        )}
      </AnimatePresence>

      {/* Reading Mode Badge */}
      <AnimatePresence>
        {readingMode && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="reading-mode-badge show"
            id="readingBadge"
          >
            <i className="fas fa-book-reader"></i>
            <span id="readingBadgeText">{getT("readMode")}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="toast show"
            style={{ display: "block" }}
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
