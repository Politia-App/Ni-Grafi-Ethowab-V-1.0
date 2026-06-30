"use client";

export default function FilterBar({
  testament,
  setTestament,
  readingMode,
  setReadingMode,
  focusMode,
  setFocusMode,
  getT,
}) {
  return (
    <div className="filter-bar" id="filterBar">
      <div className="filter-group">
        <button
          className={`filter-pill ${testament === "all" ? "active" : ""}`}
          onClick={() => setTestament("all")}
          id="tAll"
        >
          <i className="fas fa-book"></i>
          <span>{getT("all")}</span>
        </button>
        <button
          className={`filter-pill ${testament === "old" ? "active" : ""}`}
          onClick={() => setTestament("old")}
          id="tOld"
        >
          <span>{getT("ot")}</span>
        </button>
        <button
          className={`filter-pill ${testament === "new" ? "active" : ""}`}
          onClick={() => setTestament("new")}
          id="tNew"
        >
          <span>{getT("nt")}</span>
        </button>
      </div>

      <div className="filter-sep"></div>

      <div className="filter-group">
        <button
          className={`filter-pill ${readingMode ? "active" : ""}`}
          onClick={() => setReadingMode(!readingMode)}
          id="readModeBtn"
        >
          <i className="fas fa-book-reader"></i>
          <span>{getT("readMode")}</span>
        </button>
        <button
          className={`icon-btn ${focusMode ? "active" : ""}`}
          onClick={() => setFocusMode(!focusMode)}
          id="focusModeBtn"
          title={getT("focusOn")}
          style={{ height: 32, width: 32 }}
        >
          <i className="fas fa-expand-arrows-alt"></i>
        </button>
      </div>
    </div>
  );
}
