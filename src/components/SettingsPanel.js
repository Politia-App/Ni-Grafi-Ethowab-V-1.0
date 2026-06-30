"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function SettingsPanel({
  isOpen,
  onClose,
  lang,
  theme,
  setTheme,
  fontSizePx,
  setFontSizePx,
  fontFamily,
  setFontFamily,
  lineHeight,
  setLineHeight,
  textColor,
  setTextColor,
  getT,
}) {
  const fontGroups = {
    ar: ["amiri", "system"],
    cop: ["amiri", "system"],
    default: ["lora", "libre", "system"],
  };

  const allowedFonts = fontGroups[lang] || fontGroups.default;

  const isRtl = lang === "ar";
  const slideVariants = {
    hidden: { x: isRtl ? "100%" : "-100%" },
    visible: { x: 0 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay Dim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="overlay-dim show"
            style={{ zIndex: 190 }}
          />

          {/* Settings Drawer */}
          <motion.aside
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={slideVariants}
            transition={{ type: "tween", duration: 0.25 }}
            className="settings-panel open"
            style={{
              position: "fixed",
              top: "var(--header-h)",
              bottom: 0,
              right: isRtl ? 0 : "auto",
              left: !isRtl ? 0 : "auto",
              width: 320,
              zIndex: 200,
              boxShadow: isRtl
                ? "-4px 0 20px rgba(0,0,0,0.15)"
                : "4px 0 20px rgba(0,0,0,0.15)",
              borderInlineStart: isRtl ? "1px solid var(--border)" : "none",
              borderInlineEnd: !isRtl ? "1px solid var(--border)" : "none",
            }}
          >
            <div className="settings-header">
              <i className="fas fa-sliders-h" style={{ color: "var(--accent)" }}></i>
              <h3>{getT("settings")}</h3>
              <button
                className="tafsir-close"
                onClick={onClose}
                aria-label={getT("cancel")}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="settings-body">
              {/* Typography Section */}
              <div className="settings-section">
                <div className="settings-section-title">{getT("typography")}</div>

                {/* Font Size */}
                <div className="settings-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                  <label>{getT("fontSize")}</label>
                  <div className="font-size-controls" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <button
                      className="icon-btn"
                      onClick={() => setFontSizePx(Math.max(12, fontSizePx - 1))}
                      style={{ height: 28, width: 28, fontSize: "0.75rem" }}
                    >
                      <i className="fas fa-minus"></i>
                    </button>
                    <span className="font-size-val" id="fontSizeVal">
                      {fontSizePx}
                    </span>
                    <button
                      className="icon-btn"
                      onClick={() => setFontSizePx(Math.min(32, fontSizePx + 1))}
                      style={{ height: 28, width: 28, fontSize: "0.75rem" }}
                    >
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                </div>

                {/* Font Style */}
                <div
                  className="settings-row"
                  style={{
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    marginBottom: "1rem",
                  }}
                >
                  <label>{getT("fontStyle")}</label>
                  <div className="style-grid" style={{ width: "100%", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.3rem" }}>
                    {allowedFonts.includes("amiri") && (
                      <div
                        className={`style-option ${fontFamily === "amiri" ? "active" : ""}`}
                        onClick={() => setFontFamily("amiri")}
                        style={{ fontFamily: "'Amiri', serif", cursor: "pointer", display: "flex", justifyContent: "center", padding: "0.4rem" }}
                      >
                        أميري
                      </div>
                    )}
                    {allowedFonts.includes("lora") && (
                      <div
                        className={`style-option ${fontFamily === "lora" ? "active" : ""}`}
                        onClick={() => setFontFamily("lora")}
                        style={{ fontFamily: "'Lora', serif", cursor: "pointer", display: "flex", justifyContent: "center", padding: "0.4rem" }}
                      >
                        Lora
                      </div>
                    )}
                    {allowedFonts.includes("libre") && (
                      <div
                        className={`style-option ${fontFamily === "libre" ? "active" : ""}`}
                        onClick={() => setFontFamily("libre")}
                        style={{ fontFamily: "'Libre Baskerville', serif", cursor: "pointer", display: "flex", justifyContent: "center", padding: "0.4rem" }}
                      >
                        Libre
                      </div>
                    )}
                    <div
                      className={`style-option ${fontFamily === "system" ? "active" : ""}`}
                      onClick={() => setFontFamily("system")}
                      style={{ fontFamily: "serif", cursor: "pointer", display: "flex", justifyContent: "center", padding: "0.4rem" }}
                    >
                      {lang === "ar" ? "افتراضي" : "Default"}
                    </div>
                  </div>
                </div>

                {/* Text Color */}
                <div className="settings-row" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                  <label>{getT("textColor")}</label>
                  <input
                    type="color"
                    id="textColorPicker"
                    value={textColor || "#2C2420"}
                    onChange={(e) => setTextColor(e.target.value)}
                    title={getT("textColor")}
                    style={{ border: "none", width: 40, height: 28, cursor: "pointer" }}
                  />
                </div>

                {/* Line Height */}
                <div className="settings-row" style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
                    <label>{getT("lineHeight")}</label>
                    <span
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        minWidth: 28,
                        textAlign: "center",
                      }}
                      id="lineHeightVal"
                    >
                      {lineHeight.toFixed(1)}
                    </span>
                  </div>
                  <input
                    type="range"
                    id="lineHeightSlider"
                    min="1.5"
                    max="2.8"
                    step="0.1"
                    value={lineHeight}
                    onChange={(e) => setLineHeight(parseFloat(e.target.value))}
                    style={{
                      width: "100%",
                      accentColor: "var(--accent)",
                    }}
                  />
                </div>
              </div>

              {/* Theme Section */}
              <div className="settings-section">
                <div className="settings-section-title">{getT("theme")}</div>
                <div className="style-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                  <div
                    className={`style-option ${theme === "light" ? "active" : ""}`}
                    onClick={() => setTheme("light")}
                    style={{ cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem", padding: "0.5rem" }}
                  >
                    <i className="fas fa-sun"></i>
                    <span>{getT("themeLight")}</span>
                  </div>
                  <div
                    className={`style-option ${theme === "dark" ? "active" : ""}`}
                    onClick={() => setTheme("dark")}
                    style={{ cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem", padding: "0.5rem" }}
                  >
                    <i className="fas fa-moon"></i>
                    <span>{getT("themeDark")}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
