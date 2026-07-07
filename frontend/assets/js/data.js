/* ============================================================
   data.js — loads the JSON catalogue (books / categories / authors)
   once, caches it, and exposes lookup helpers. All data is static
   JSON shipped with the site — no API, no backend.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  let cache = null;
  let loadPromise = null;

  async function fetchJSON(file) {
    const res = await fetch(BV.asset('data/' + file), { cache: 'no-cache' });
    if (!res.ok) throw new Error('Failed to load ' + file + ' (' + res.status + ')');
    return res.json();
  }

  BV.data = {
    /** Load and cache all catalogue data. Safe to call many times. */
    load() {
      if (loadPromise) return loadPromise;
      loadPromise = (async () => {
        const [books, categories, authors] = await Promise.all([
          fetchJSON('books.json'),
          fetchJSON('categories.json'),
          fetchJSON('authors.json'),
        ]);
        cache = { books, categories, authors };
        return cache;
      })().catch((err) => {
        loadPromise = null; // allow retry
        console.error('[BookVista] data load error:', err);
        throw err;
      });
      return loadPromise;
    },

    get all() {
      return cache;
    },
    get books() {
      return (cache && cache.books) || [];
    },
    get categories() {
      return (cache && cache.categories) || [];
    },
    get authors() {
      return (cache && cache.authors) || [];
    },

    bookById(id) {
      return this.books.find((b) => b.id === id) || null;
    },

    /** Resolve a book from a modern id or a legacy *-product*.html url. */
    bookByAny(idOrLegacy) {
      if (!idOrLegacy) return null;
      return (
        this.bookById(idOrLegacy) ||
        this.books.find((b) => b.legacyUrl === idOrLegacy) ||
        null
      );
    },

    byCategory(catId) {
      return this.books.filter((b) => b.category === catId);
    },

    category(catId) {
      return this.categories.find((c) => c.id === catId) || null;
    },

    /** Case-insensitive search across title & author. */
    search(query, limit) {
      const q = String(query || '').trim().toLowerCase();
      if (!q) return [];
      const hits = this.books.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
      );
      return limit ? hits.slice(0, limit) : hits;
    },

    /** N recommendations from the same category, excluding a given book. */
    recommendations(book, count) {
      if (!book) return this.books.slice(0, count || 3);
      const same = this.byCategory(book.category).filter((b) => b.id !== book.id);
      return same.slice(0, count || 3);
    },
  };
})();
