/* ============================================================
   home.js — fills the dynamic sections of the landing page
   from the JSON catalogue (best sellers + category cards).
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  window.__pageInit = function ({ dataOk }) {
    if (!dataOk) return;

    // Featured best sellers (first four featured titles)
    const featured = document.querySelector('#home-featured .book-grid');
    if (featured) BV.cards.renderBooks(BV.data.byCategory('featured').slice(0, 4), featured);

    // Indian romance best sellers
    const indian = document.querySelector('#home-indian .book-grid');
    if (indian) BV.cards.renderBooks(BV.data.byCategory('indian').slice(0, 4), indian);

    // Category cards
    const cats = document.querySelector('#home-categories .category-grid');
    if (cats) cats.innerHTML = BV.data.categories.map((c) => BV.cards.category(c)).join('');

    // Full catalogue (products page)
    const all = document.querySelector('#all-books .book-grid');
    if (all) BV.cards.renderBooks(BV.data.books, all);
  };
})();
