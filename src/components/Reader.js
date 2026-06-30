"use client";

import { useEffect, useRef, useState } from "react";
import { BOOKS } from "../data/books";
import { VERSES } from "../data/verses";
import { motion, AnimatePresence } from "framer-motion";

export default function Reader({
  lang,
  activeBookId,
  activeChapter,
  view,
  fontSizePx,
  fontFamily,
  lineHeight,
  textColor,
  highlights,
  activeVerse,
  setActiveVerse,
  setChapter,
  setView,
  onRightClickVerse,
  getT,
}) {
  const containerRef = useRef(null);
  const touchStart = useRef({ x: 0, y: 0 });

  const activeBook = [...BOOKS.old, ...BOOKS.new].find(
    (b) => b.id === activeBookId
  );

  const bookName = (b) => {
    if (!b) return "";
    return b[lang] || b.ar;
  };

  // Generate mock verses if actual verses are missing
  const getChapterVerses = () => {
    const key = `${activeBookId}_${activeChapter}`;
    if (VERSES[key]) return VERSES[key];

    // Fallback/Mock verses generator
    const count = 15;
    const sample = [];
    for (let i = 1; i <= count; i++) {
      sample.push({
        v: i,
        ar: `[نص الآية ${i} من الأصحاح ${activeChapter}]`,
        en: `[Verse ${i} of chapter ${activeChapter}]`,
        fr: `[Verset ${i} du chapitre ${activeChapter}]`,
        de: `[Vers ${i} von Kapitel ${activeChapter}]`,
        cop: `[Ⲥⲧⲓⲭⲟⲥ ${i} ⲛ̀ⲧⲉ ⲕⲉⲫⲁⲗⲁⲓⲟⲛ ${activeChapter}]`,
      });
    }
    return sample;
  };

  const verses = getChapterVerses();
  const isRtl = lang === "ar";

  // Navigation handlers
  const changeChapter = (delta) => {
    if (!activeBook) return;
    const next = activeChapter + delta;
    if (next < 1 || next > activeBook.ch) return;
    setChapter(next);
    setActiveVerse(null);
  };

  const navigateByDirection = (direction) => {
    // If RTL: swipe/drag left goes to next chapter (+1), right goes to prev (-1)
    // If LTR: swipe/drag left goes to next chapter (+1), right goes to prev (-1)
    // In original code:
    // delta = direction === "left" ? (isRtl ? 1 : -1) : (isRtl ? -1 : 1)
    const delta = direction === "left" ? (isRtl ? 1 : -1) : (isRtl ? -1 : 1);
    changeChapter(delta);
  };

  // Swipe / Drag Gestures
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    const threshold = 70;

    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > threshold) {
      if (dx < 0) {
        navigateByDirection("right");
      } else {
        navigateByDirection("left");
      }
    }
  };

  // Map font-family styles
  const fontMap = {
    amiri: "'Amiri', serif",
    lora: "'Lora', serif",
    libre: "'Libre Baskerville', serif",
    system: "serif",
  };

  const verseStyle = {
    fontSize: `${fontSizePx}px`,
    fontFamily: fontMap[fontFamily] || "'Amiri', serif",
    lineHeight: lineHeight,
    color: textColor || "var(--text-verse)",
  };

  // Render chapters grid selection
  if (view === "chapters") {
    const chapterButtons = [];
    for (let i = 1; i <= (activeBook?.ch || 0); i++) {
      chapterButtons.push(
        <button
          key={i}
          className={`ch-btn ${i === activeChapter ? "active" : ""}`}
          onClick={() => {
            setChapter(i);
            setView("verses");
          }}
        >
          {i}
        </button>
      );
    }

    return (
      <main className="reader" id="reader">
        <div className="reader-inner">
          <div style={{ marginBottom: "1.5rem" }}>
            <div
              style={{
                fontFamily: "'Amiri', serif",
                fontSize: "1.8rem",
                fontWeight: 700,
                color: "var(--accent)",
                marginBottom: "0.25rem",
              }}
            >
              {bookName(activeBook)}
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              {activeBook?.ch} {getT("chapters")}
            </div>
          </div>
          <div
            style={{
              fontSize: "0.8rem",
              color: "var(--text-muted)",
              marginBottom: "0.75rem",
              letterSpacing: "0.05em",
            }}
          >
            {getT("chapter").toUpperCase()}
          </div>
          <div className="chapter-grid">{chapterButtons}</div>
        </div>
      </main>
    );
  }

  // Render verses view
  const prevDisabled = isRtl
    ? activeChapter >= (activeBook?.ch || 0)
    : activeChapter <= 1;
  const nextDisabled = isRtl
    ? activeChapter <= 1
    : activeChapter >= (activeBook?.ch || 0);

  return (
    <main className="reader" id="reader">
      <div className="reader-inner" ref={containerRef}>
        <div className="chapter-nav" aria-label={getT("chapterNavigation")}>
          <button
            className="chapter-nav-btn"
            disabled={prevDisabled}
            onClick={() => navigateByDirection("left")}
            aria-label={isRtl ? "Next chapter" : "Previous chapter"}
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <div className="chapter-title-block">
            <div className="chapter-book-name">{bookName(activeBook)}</div>
            <div className="chapter-number">{activeChapter}</div>
            <div
              className="chapter-select"
              onClick={() => setView("chapters")}
              style={{ cursor: "pointer" }}
            >
              <i className="fas fa-th"></i> {getT("chapters")}
            </div>
            <div className="chapter-swipe-hint">{getT("swipeHint")}</div>
          </div>
          <button
            className="chapter-nav-btn"
            disabled={nextDisabled}
            onClick={() => navigateByDirection("right")}
            aria-label={isRtl ? "Previous chapter" : "Next chapter"}
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>

        {/* Slide animate-on-change container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeBookId}_${activeChapter}`}
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
            transition={{ duration: 0.2 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="verses-container"
            dir={isRtl ? "rtl" : "ltr"}
            id="versesContainer"
          >
            {verses.map((v) => {
              const vkey = `${activeBookId}_${activeChapter}_${v.v}`;
              const hlType = highlights[vkey];

              let cls = "";
              if (hlType === "highlight") cls = " highlighted";
              else if (hlType === "select") cls = " selected";
              else if (hlType === "read" || activeVerse === vkey)
                cls = " reading-active";

              const text = v[lang] || v.text || v.ar || v.en || "";

              return (
                <div
                  key={v.v}
                  className={`verse-block${cls}`}
                  data-vkey={vkey}
                  data-v={v.v}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    onRightClickVerse(e, vkey, text);
                  }}
                  onClick={() => {
                    if (activeVerse === vkey) {
                      setActiveVerse(null);
                    } else {
                      setActiveVerse(vkey);
                    }
                  }}
                >
                  <span className="verse-num">{v.v}</span>
                  <span className="verse-text" style={verseStyle}>
                    {text}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
