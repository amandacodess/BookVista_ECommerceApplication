/* ============================================================
   book.js — renders a single book detail page from ?id=<slug>.
   One template replaces the ~48 old per-book HTML files.
   Also renders same-category recommendations.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  window.__pageInit = function ({ dataOk }) {
    if (!dataOk) return;

    const id = BV.getParam('id');
    const book = BV.data.bookByAny(id);
    const detail = document.getElementById('book-detail');

    if (!book) {
      if (detail) {
        detail.innerHTML =
          '<div class="empty-state"><i class="fas fa-book"></i><h2>Book not found</h2>' +
          `<p>Browse our <a href="${BV.pageUrl('products.html')}">collections</a> instead.</p></div>`;
      }
      return;
    }

    const cat = BV.data.category(book.category);
    document.title = book.title + ' — BookVista';

    if (detail) {
      const liked = BV.wishlist.has(book.id);
      detail.innerHTML = `
        <div class="product-media">
          <button class="wishlist-heart js-wishlist ${liked ? 'is-active' : ''}"
                  data-book-id="${book.id}" aria-pressed="${liked}"
                  aria-label="${liked ? 'Remove from' : 'Add to'} wishlist">
            <i class="${liked ? 'fas' : 'far'} fa-heart"></i>
          </button>
          <img src="${BV.asset(book.image)}" alt="Cover of ${BV.escapeHtml(book.title)}">
        </div>
        <div class="product-info">
          <p class="eyebrow">${cat ? BV.escapeHtml(cat.name.replace(' Best Sellers', '')) : ''}</p>
          <h1>${BV.escapeHtml(book.title)}</h1>
          <p class="author">by ${BV.escapeHtml(book.author)}</p>
          <p class="price">${BV.formatPrice(book.price)}</p>
          <p class="description">${BV.escapeHtml(book.description)}</p>
          <div class="product-actions">
            <button class="btn js-add-to-cart"><i class="fas fa-shopping-cart"></i> Add to Cart</button>
            <a class="btn btn--ghost" href="${BV.pageUrl('category.html', { cat: book.category })}">More like this</a>
          </div>
        </div>`;

      detail.querySelector('.js-add-to-cart').addEventListener('click', () => {
        BV.cart.add(book);
      });
    }

    // Recommendations
    const recos = BV.data.recommendations(book, 3);
    const recoGrid = document.getElementById('recommended-books');
    if (recoGrid) {
      recoGrid.className = 'book-grid';
      BV.cards.renderBooks(recos, recoGrid);
    }

    // repaint the detail heart if wishlist changes elsewhere
    if (BV.wishlist) BV.wishlist.updateBadge();
  };
})();
