// src/App.jsx
import { useState, useEffect } from "react";
import books from "./data/books.json";
import "./App.css";
import logo from "./assets/katha-logo.png";


function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Lightbox modal state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState("");
  const [lightboxTitle, setLightboxTitle] = useState("");

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close lightbox on ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openLightbox = (src, title) => {
    if (!src) return;
    setLightboxSrc(src);
    setLightboxTitle(title || "");
    setLightboxOpen(true);
    // prevent body scroll while open
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxSrc("");
    setLightboxTitle("");
    document.body.style.overflow = "";
  };

  const normalizedSearch = searchTerm.toLowerCase().trim();
  const filteredBooks = books.filter((book) => {
    const title = (book.title || "").toLowerCase();
    const series = (book.series || "").toLowerCase();
    if (!normalizedSearch) return true;
    return title.includes(normalizedSearch) || series.includes(normalizedSearch);
  });

  return (
    <div className="app-root">
      <header className="app-header">
  <div className="header-inner">

    <img
  src={logo}
  alt="Katha Kids Library Logo"
  className="app-logo"
/>

    <div className="title-block">
      <h1 className="main-title">Katha Kids Library</h1>
      <p className="subtitle">Igniting Imaginations</p>
    </div>

  </div>
</header>

      <main className="content">
        <section className="toolbar">
          <div className="search-wrapper" role="search">
            <span className="search-icon" aria-hidden>🔍</span>
            <input
              aria-label="Search books by title or series"
              type="text"
              className="search-input"
              placeholder="Search by title or series..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                className="clear-btn"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
                title="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {searchTerm && (
            <p className="search-count">
              Showing {filteredBooks.length} of {books.length} books
            </p>
          )}
        </section>

        <section className="grid" aria-live="polite">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book, index) => (
              <article className="card" key={index}>
                <div
                  className="image-wrapper"
                  role="button"
                  tabIndex={0}
                  onClick={() => openLightbox(book.imageUrl, book.title)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") openLightbox(book.imageUrl, book.title);
                  }}
                  title="Click to view larger"
                >
                  {book.imageUrl ? (
                    <img
                      src={book.imageUrl}
                      alt={book.title}
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="image-placeholder">No Image</div>
                  )}
                </div>

                <div className="card-body">
                  <h2 className="book-title" title={book.title}>
                    {book.title}
                  </h2>

                  {book.series && <span className="series-badge">{book.series}</span>}
                </div>
              </article>
            ))
          ) : (
            <div className="no-results">No books found. Try a different search.</div>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Katha Kids Library</p>
      </footer>

      {/* Scroll top */}
      {showScrollTop && (
        <button
          className="scroll-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}

      {/* Lightbox / modal */}
      {lightboxOpen && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target.classList.contains("lightbox-overlay")) closeLightbox();
          }}
        >
          <div className="lightbox-panel" role="document">
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
              ✕
            </button>

            <div className="lightbox-image-wrap">
              {lightboxSrc ? (
                <img src={lightboxSrc} alt={lightboxTitle || "Book cover"} />
              ) : (
                <div className="image-placeholder">No Image</div>
              )}
            </div>

            {lightboxTitle && <div className="lightbox-caption">{lightboxTitle}</div>}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
