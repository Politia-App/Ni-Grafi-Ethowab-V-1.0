"use client";

import { motion } from "framer-motion";

export default function LanguageDropdown({ isOpen, activeLang, onSelect, alignLeft }) {
  if (!isOpen) return null;

  const languages = [
    { code: "ar", name: "العربية", flag: "Ar" },
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "cop", name: "ⲕⲉⲙⲉ", flag: "CO" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className="lang-dropdown open"
      style={{
        position: "absolute",
        top: "100%",
        [alignLeft ? "left" : "right"]: alignLeft ? "1rem" : "0",
        zIndex: 150,
      }}
    >
      {languages.map((lang) => (
        <div
          key={lang.code}
          className={`lang-item ${activeLang === lang.code ? "active" : ""}`}
          onClick={() => onSelect(lang.code)}
        >
          <span className="lang-flag">{lang.flag}</span> {lang.name}
        </div>
      ))}
    </motion.div>
  );
}
