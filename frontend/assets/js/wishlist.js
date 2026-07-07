/* ============================================================
   wishlist.js — favourite books, persisted in localStorage.
   Clicking a heart toggles liked/unliked and updates the icon.
   No backend.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;
  const KEY = 'bv_wishlist';

  function ids() {
    return BV.store.get(KEY, []);
  }
  function save(list) {
    BV.store.set(KEY, list);
    BV.bus.emit('wishlist:change', list);
  }

  BV.wishlist = {
    ids,
    has(id) {
      return ids().includes(id);
    },
    count() {
      return ids().length;
    },
    toggle(id) {
      const list = ids();
      const i = list.indexOf(id);
      let added;
      if (i === -1) {
        list.push(id);
        added = true;
      } else {
        list.splice(i, 1);
        added = false;
      }
      save(list);
      return added;
    },

    /** Sync a single heart button's visual state. */
    paintButton(btn) {
      const id = btn.getAttribute('data-book-id');
      const liked = this.has(id);
      btn.classList.toggle('is-active', liked);
      btn.setAttribute('aria-pressed', String(liked));
      btn.setAttribute('aria-label', (liked ? 'Remove from' : 'Add to') + ' wishlist');
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fas', liked);
        icon.classList.toggle('far', !liked);
      }
    },

    /** Update the header heart badge. */
    updateBadge() {
      const badge = document.querySelector('.js-wishlist-badge');
      if (!badge) return;
      const n = this.count();
      badge.textContent = n;
      badge.classList.toggle('show', n > 0);
    },

    /** Delegated click handling for every heart on the page. */
    init() {
      this.updateBadge();
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('.js-wishlist');
        if (!btn) return;
        e.preventDefault();
        const id = btn.getAttribute('data-book-id');
        const book = BV.data.bookById(id);
        const added = this.toggle(id);
        // repaint all buttons for this book (grid + detail can coexist)
        document
          .querySelectorAll('.js-wishlist[data-book-id="' + CSS.escape(id) + '"]')
          .forEach((b) => this.paintButton(b));
        BV.toast(added ? `Added “${book ? book.title : 'book'}” to wishlist` : 'Removed from wishlist');
      });

      // keep badge + hearts in sync if changed elsewhere (e.g. wishlist page)
      BV.bus.on('wishlist:change', () => {
        this.updateBadge();
        document.querySelectorAll('.js-wishlist').forEach((b) => this.paintButton(b));
      });
    },

    /** Render the dedicated wishlist page. */
    renderPage(container) {
      if (!container) return;
      const books = ids()
        .map((id) => BV.data.bookById(id))
        .filter(Boolean);
      if (!books.length) {
        container.innerHTML = `
          <div class="empty-state">
            <i class="far fa-heart"></i>
            <h2>Your wishlist is empty</h2>
            <p>Tap the heart on any book to save it here for later.</p>
            <a href="${BV.pageUrl('products.html')}" class="btn" style="margin-top:1.5rem">Browse Books</a>
          </div>`;
        return;
      }
      const grid = document.createElement('div');
      grid.className = 'book-grid';
      BV.cards.renderBooks(books, grid);
      container.innerHTML = '';
      container.appendChild(grid);
    },
  };
})();
