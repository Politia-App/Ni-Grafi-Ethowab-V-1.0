"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LanguageDropdown from "./LanguageDropdown";

export default function Header({
  lang,
  theme,
  isSidebarOpen,
  toggleSidebar,
  toggleTheme,
  toggleSettings,
  openSearch,
  setLang,
  getT,
}) {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const langLabels = {
    ar: "ع",
    en: "En",
    fr: "Fr",
    de: "De",
    cop: "ⲕⲉ",
  };

  const handleLangSelect = (code) => {
    setLang(code);
    setIsLangOpen(false);
  };

  return (
    <>
      <header className="header" id="mainHeader">
        <div className="header-brand" id="headerBrand">
          <div className="header-icon" aria-hidden="true">
            <i className="fas fa-cross"></i>
          </div>
          <div>
            <div className="header-title" id="appTitle">
              {getT("appName")}
            </div>
            <div className="header-subtitle" id="appSubtitle">
              {getT("appSub")}
            </div>
          </div>
        </div>

        <div className="header-actions">
          {/* Desktop Actions */}
          <button
            className="icon-btn desktop-only"
            onClick={openSearch}
            title={getT("search")}
            aria-label={getT("search")}
          >
            <i className="fas fa-search"></i>
          </button>

          <div style={{ position: "relative" }} className="desktop-only">
            <button
              className="lang-btn"
              onClick={() => setIsLangOpen(!isLangOpen)}
              aria-expanded={isLangOpen}
            >
              <i className="fas fa-globe"></i>
              <span id="langLabel">{langLabels[lang]}</span>
              <i className="fas fa-chevron-down" style={{ fontSize: "0.65rem" }}></i>
            </button>
            <AnimatePresence>
              <LanguageDropdown
                isOpen={isLangOpen}
                activeLang={lang}
                onSelect={handleLangSelect}
                alignLeft={lang !== "ar"}
              />
            </AnimatePresence>
          </div>

          <button
            className="icon-btn desktop-only"
            onClick={toggleTheme}
            title={getT("appearance")}
          >
            <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`}></i>
          </button>

          <button
            className="icon-btn desktop-only"
            onClick={toggleSettings}
            title={getT("settings")}
          >
            <i className="fas fa-sliders-h"></i>
          </button>

          <button
            className={`icon-btn desktop-only ${isSidebarOpen ? "active" : ""}`}
            onClick={toggleSidebar}
            title={getT("menu")}
          >
            <i className="fas fa-book-open"></i>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="icon-btn mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            title={getT("menu")}
          >
            <i className={`fas ${isMobileMenuOpen ? "fa-times" : "fa-bars"}`}></i>
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="mobile-menu open"
            style={{
              position: "fixed",
              top: "var(--header-h)",
              left: lang === "ar" ? "auto" : "1rem",
              right: lang === "ar" ? "1rem" : "auto",
              zIndex: 98,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <button
              className="mobile-menu-item"
              onClick={() => {
                setIsMobileMenuOpen(false);
                openSearch();
              }}
            >
              <i className="fas fa-search"></i>
              <span>{getT("search")}</span>
            </button>
            <button
              className="mobile-menu-item"
              onClick={() => {
                setIsMobileMenuOpen(false);
                toggleSettings();
              }}
            >
              <i className="fas fa-sliders-h"></i>
              <span>{getT("settings")}</span>
            </button>
            <button
              className="mobile-menu-item"
              onClick={() => {
                setIsMobileMenuOpen(false);
                toggleTheme();
              }}
            >
              <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`}></i>
              <span>{getT("appearance")}</span>
            </button>
            <button
              className="mobile-menu-item"
              onClick={() => {
                setIsMobileMenuOpen(false);
                toggleSidebar();
              }}
            >
              <i className="fas fa-book-open"></i>
              <span>{getT("menu")}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
