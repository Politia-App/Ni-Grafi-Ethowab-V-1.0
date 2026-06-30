"use client";

import { motion, AnimatePresence } from "framer-motion";
import { BOOKS } from "../data/books";
import { VERSES } from "../data/verses";

export default function TafsirPanel({
  isOpen,
  onClose,
  lang,
  verseKey,
  verseText,
  isMobile,
  getT,
}) {
  const getVerseTafsir = () => {
    if (!verseKey) return "";
    const [bookId, chStr, vStr] = verseKey.split("_");
    const ch = parseInt(chStr);
    const v = parseInt(vStr);
    const key = `${bookId}_${ch}`;
    const chapterVerses = VERSES[key];
    if (!chapterVerses) return "";

    const verseObj = chapterVerses.find((item) => item.v === v);
    if (!verseObj) return "";

    const tafsirMap = {
      ar: "tafsir",
      en: "tafsirEn",
      fr: "tafsirFr",
      de: "tafsirDe",
      cop: "tafsirCop",
    };

    const targetKey = tafsirMap[lang] || "tafsir";
    return (
      verseObj[targetKey] ||
      verseObj.tafsir ||
      verseObj.tafsirEn ||
      (lang === "ar"
        ? "التفسير غير متوفر بعد لهذه اللغة."
        : "Commentary is not available yet for this language.")
    );
  };

  const activeBookId = verseKey ? verseKey.split("_")[0] : "";
  const activeBook = [...BOOKS.old, ...BOOKS.new].find(
    (b) => b.id === activeBookId
  );
  const chNum = verseKey ? verseKey.split("_")[1] : "";
  const vNum = verseKey ? verseKey.split("_")[2] : "";

  const bookName = (b) => {
    if (!b) return "";
    return b[lang] || b.ar;
  };

  const formattedRef = activeBook
    ? `${bookName(activeBook)} ${chNum}:${vNum}`
    : "";

  const content = getVerseTafsir();
  const isRtl = lang === "ar";

  // Desktop side panel (width transition)
  // Mobile slide panel (sliding overlay)
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.aside
          initial={
            isMobile
              ? { x: isRtl ? "-100%" : "100%", opacity: 0 }
              : { width: 0, opacity: 0 }
          }
          animate={
            isMobile
              ? { x: 0, opacity: 1 }
              : { width: 340, opacity: 1 }
          }
          exit={
            isMobile
              ? { x: isRtl ? "-100%" : "100%", opacity: 0 }
              : { width: 0, opacity: 0 }
          }
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className={`tafsir-panel ${isOpen ? "open" : ""}`}
          style={{
            position: isMobile ? "fixed" : "relative",
            zIndex: isMobile ? 120 : 10,
            height: isMobile ? "calc(100vh - var(--header-h))" : "100%",
            top: isMobile ? "var(--header-h)" : "0",
            left: isMobile && isRtl ? 0 : "auto",
            right: isMobile && !isRtl ? 0 : "auto",
            overflow: "hidden",
            boxShadow: isMobile ? "0 4px 20px rgba(0,0,0,0.15)" : "none",
            borderInlineStart: "1px solid var(--border)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div className="tafsir-header">
            <i className="fas fa-book-open" style={{ color: "var(--accent)" }}></i>
            <h3>
              {getT("tafsir")} {formattedRef && `(${formattedRef})`}
            </h3>
            <button
              className="tafsir-close"
              onClick={onClose}
              aria-label={getT("cancel")}
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="tafsir-verse">{verseText}</div>

          <div className="tafsir-content" style={{ flex: 1, overflowY: "auto" }}>
            <div
              style={{
                padding: "0.5rem 0",
                lineHeight: 2,
                fontFamily: lang === "ar" ? "'Amiri', serif" : "'Lora', serif",
                fontSize: "0.95rem",
                color: "var(--text-secondary)",
              }}
            >
              {content}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
