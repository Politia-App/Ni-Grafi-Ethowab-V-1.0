"use client";

import { useState } from "react";
import { BOOKS } from "../data/books";
import { motion, AnimatePresence } from "framer-motion";

export default function Sidebar({
  lang,
  testament,
  activeBook,
  isSidebarOpen,
  isMobile,
  onSelectBook,
  getT,
}) {
  const [searchQuery, setSearchQuery] = useState("");

  const bookName = (b) => {
    return b[lang] || b.ar;
  };

  const filterBooks = (booksList) => {
    const q = searchQuery.toLowerCase();
    if (!q) return booksList;
    return booksList.filter((b) => {
      const name = bookName(b);
      return (
        name.toLowerCase().includes(q) ||
        (b.ar && b.ar.toLowerCase().includes(q)) ||
        (b.en && b.en.toLowerCase().includes(q)) ||
        (b.fr && b.fr.toLowerCase().includes(q)) ||
        (b.de && b.de.toLowerCase().includes(q)) ||
        (b.cop && b.cop.toLowerCase().includes(q))
      );
    });
  };

  const groups = [
    { key: "old", label: getT("oldTestament"), books: BOOKS.old },
    { key: "new", label: getT("newTestament"), books: BOOKS.new },
  ];

  const sidebarContent = (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column" }}>
      <div className="sidebar-search">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={getT("bookSearchPh")}
          aria-label={getT("bookSearchPh")}
        />
      </div>
      <div className="sidebar-list" id="bookList">
        {groups.map((g) => {
          if (testament !== "all" && testament !== g.key) return null;
          const visible = filterBooks(g.books);
          if (!visible.length) return null;

          return (
            <div key={g.key} className="testament-group">
              <div className="testament-header">{g.label}</div>
              {visible.map((b) => (
                <div
                  key={b.id}
                  className={`book-item ${b.id === activeBook ? "active" : ""}`}
                  onClick={() => onSelectBook(b.id)}
                >
                  <span>{bookName(b)}</span>
                  <span className="book-chapters">
                    {b.ch} {getT("chapters")}
                  </span>
                </div>
              ))}
            </div>
          );
        })}
        {testament === "all" &&
          filterBooks(BOOKS.old).length === 0 &&
          filterBooks(BOOKS.new).length === 0 && (
            <div style={{ padding: "1.5rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.85rem" }}>
              {getT("noResults")}
            </div>
          )}
      </div>
    </div>
  );

  const isRtl = lang === "ar";

  // Desktop Animation: adjust width
  // Mobile Animation: slide in from left/right
  return (
    <AnimatePresence initial={false}>
      {isSidebarOpen && (
        <motion.aside
          initial={
            isMobile
              ? { x: isRtl ? "100%" : "-100%", opacity: 0 }
              : { width: 0, opacity: 0 }
          }
          animate={
            isMobile
              ? { x: 0, opacity: 1 }
              : { width: 260, opacity: 1 }
          }
          exit={
            isMobile
              ? { x: isRtl ? "100%" : "-100%", opacity: 0 }
              : { width: 0, opacity: 0 }
          }
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className={`sidebar ${isMobile ? "mobile-open" : ""}`}
          style={{
            position: isMobile ? "fixed" : "relative",
            zIndex: isMobile ? 120 : 10,
            height: isMobile ? "calc(100vh - var(--header-h))" : "100%",
            top: isMobile ? "var(--header-h)" : "0",
            right: isMobile && isRtl ? 0 : "auto",
            left: isMobile && !isRtl ? 0 : "auto",
            overflow: "hidden",
            boxShadow: isMobile ? "0 4px 20px rgba(0,0,0,0.15)" : "none",
          }}
        >
          {sidebarContent}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
