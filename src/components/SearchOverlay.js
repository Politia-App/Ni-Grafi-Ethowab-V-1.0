"use client";

import { useState, useEffect, useRef } from "react";
import { BOOKS } from "../data/books";
import { VERSES } from "../data/verses";
import { motion, AnimatePresence } from "framer-motion";

export default function SearchOverlay({ isOpen, onClose, lang, onSelectResult, getT }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const bookName = (b) => {
    return b[lang] || b.ar;
  };

  const performSearch = () => {
    if (!query.trim()) return [];

    const fl = query.toLowerCase();
    const found = [];
    const allBooks = [...BOOKS.old, ...BOOKS.new];

    // Search books
    allBooks.forEach((bk) => {
      const bname = bookName(bk).toLowerCase();
      if (bname.includes(fl)) {
        found.push({
          book: bk,
          ch: 1,
          v: null,
          text: "",
          isBook: true,
        });
      }
    });

    // Search verses
    Object.keys(VERSES).forEach((key) => {
      const [bid, ch] = key.split("_");
      const bk = allBooks.find((b) => b.id === bid);
      if (!bk) return;

      VERSES[key].forEach((v) => {
        const arText = v.ar || "";
        const enText = v.en || "";
        const frText = v.fr || "";
        const deText = v.de || "";
        const copText = v.cop || "";
        const textVal = v.text || "";

        const searchBlob = `${arText}|${enText}|${frText}|${deText}|${copText}|${textVal}`.toLowerCase();

        if (searchBlob.includes(fl)) {
          // Get text based on current language
          const text = v[lang] || v.text || v.ar || v.en || v.fr || v.de || v.cop || "";
          found.push({
            book: bk,
            ch: parseInt(ch),
            v: v.v,
            text: text,
            isBook: false,
          });
        }
      });
    });

    return found.slice(0, 30);
  };

  const results = performSearch();

  const highlightText = (text, highlight) => {
    if (!highlight.trim()) return text;
    const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    const parts = text.split(regex);
    return (
      <span>
        {parts.map((part, i) =>
          regex.test(part) ? (
            <mark key={i}>{part}</mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="search-overlay open"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        style={{ display: "flex" }}
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="search-box"
        >
          <div className="search-input-wrap">
            <i className="fas fa-search"></i>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={getT("searchPh")}
              autoComplete="off"
            />
            <button
              className="icon-btn"
              onClick={onClose}
              style={{ height: 28, width: 28, fontSize: "0.8rem", flexShrink: 0 }}
              title={getT("cancel")}
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="search-results">
            {query.trim() === "" ? (
              <div className="search-empty">{getT("searchPrompt")}</div>
            ) : results.length === 0 ? (
              <div className="search-empty">{getT("noResults")}</div>
            ) : (
              results.map((r, index) => (
                <div
                  key={index}
                  className="search-result-item"
                  onClick={() => onSelectResult(r.book.id, r.ch, r.v)}
                >
                  {r.isBook ? (
                    <div className="search-result-ref">📖 {bookName(r.book)}</div>
                  ) : (
                    <>
                      <div className="search-result-ref">
                        {bookName(r.book)} {r.ch}:{r.v}
                      </div>
                      <div className="search-result-text">
                        {highlightText(r.text, query)}
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
