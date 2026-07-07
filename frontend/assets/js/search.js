/* ============================================================
   search.js — live search over the local book catalogue.
   Renders results into the header search panel.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  function render(results, container) {
    if (!results.length) {
      container.innerHTML = '<div class="search-empty">No books found. Try another title or author.</div>';
      return;
    }
    container.innerHTML = results
      .map(
        (b) => `
        <a href="${BV.pageUrl('book.html', { id: b.id })}">
          <img src="${BV.asset(b.image)}" alt="" loading="lazy">
          <span>
            <span class="r-title">${BV.escapeHtml(b.title)}</span><br>
            <span class="r-author">${BV.escapeHtml(b.author)} · ${BV.formatPrice(b.price)}</span>
          </span>
        </a>`
      )
      .join('');
  }

  BV.search = {
    init() {
      const input = document.querySelector('.js-search-input');
      const results = document.querySelector('.js-search-results');
      if (!input || !results) return;

      let t;
      input.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => {
          const q = input.value.trim();
          if (!q) {
            results.innerHTML = '';
            return;
          }
          render(BV.data.search(q, 8), results);
        }, 120);
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const first = results.querySelector('a');
          if (first) window.location.href = first.getAttribute('href');
        }
      });
    },
  };
})();
