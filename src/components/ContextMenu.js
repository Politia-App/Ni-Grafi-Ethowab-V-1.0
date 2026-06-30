"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function ContextMenu({ x, y, isOpen, onClose, onAction, getT }) {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Screen boundary logic
  const mw = 180;
  const mh = 160;
  let posX = x;
  let posY = y;

  if (typeof window !== "undefined") {
    if (posX + mw > window.innerWidth) posX = window.innerWidth - mw - 8;
    if (posY + mh > window.innerHeight) posY = window.innerHeight - mh - 8;
  }

  return (
    <motion.div
      ref={menuRef}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.1 }}
      className="ctx-menu open"
      style={{
        position: "fixed",
        left: posX,
        top: posY,
        zIndex: 1000,
        display: "block",
      }}
    >
      <div className="ctx-item" onClick={() => onAction("read")}>
        <i className="fas fa-book-open"></i>
        <span>{getT("read")}</span>
      </div>
      <div className="ctx-item" onClick={() => onAction("select")}>
        <i className="fas fa-text-width"></i>
        <span>{getT("selectText")}</span>
      </div>
      <div className="ctx-item" onClick={() => onAction("highlight")}>
        <i className="fas fa-highlighter"></i>
        <span>{getT("highlight")}</span>
      </div>
      <div className="ctx-sep"></div>
      <div className="ctx-item" onClick={() => onAction("tafsir")}>
        <i className="fas fa-book"></i>
        <span>{getT("tafsir")}</span>
      </div>
    </motion.div>
  );
}
