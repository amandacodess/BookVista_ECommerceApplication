/* ============================================================
   book-card.js — reusable book card + category card markup.
   Single source of truth for how a book is displayed in a grid.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  BV.cards = {
    /** HTML for one book card, including a wishlist heart. */
    book(b) {
      const liked = BV.wishlist && BV.wishlist.has(b.id);
      const url = BV.pageUrl('book.html', { id: b.id });
      return `
        <article class="book-card" data-book-id="${b.id}">
          <button class="wishlist-heart js-wishlist ${liked ? 'is-active' : ''}"
                  data-book-id="${b.id}"
                  aria-pressed="${liked ? 'true' : 'false'}"
                  aria-label="${liked ? 'Remove from' : 'Add to'} wishlist">
            <i class="${liked ? 'fas' : 'far'} fa-heart"></i>
          </button>
          <a href="${url}" aria-label="${BV.escapeHtml(b.title)}">
            <img class="book-thumb" src="${BV.asset(b.image)}" alt="Cover of ${BV.escapeHtml(b.title)}" loading="lazy">
          </a>
          <h3><a href="${url}">${BV.escapeHtml(b.title)}</a></h3>
          <p class="book-author">by ${BV.escapeHtml(b.author)}</p>
          <p class="price">${BV.formatPrice(b.price)}</p>
          <a href="${url}" class="btn btn--sm buy-now">View Book</a>
        </article>`;
    },

    /** Render an array of books into a container element. */
    renderBooks(books, container) {
      if (!container) return;
      container.innerHTML = books.map((b) => this.book(b)).join('');
    },

    /** HTML for a category promo card. */
    category(c) {
      return `
        <article class="category-card">
          <img src="${BV.asset(c.hero)}" alt="${BV.escapeHtml(c.name)}" loading="lazy">
          <h3>${BV.escapeHtml(c.name)}</h3>
          <p>${BV.escapeHtml(c.tagline)}</p>
          <a href="${BV.pageUrl('category.html', { cat: c.id })}" class="btn btn--sm">Shop Now</a>
        </article>`;
    },
  };
})();
