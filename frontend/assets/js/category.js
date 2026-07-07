/* ============================================================
   category.js — renders a category page from ?cat=<id>.
   One template replaces the old per-category HTML files.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  window.__pageInit = function ({ dataOk }) {
    if (!dataOk) return;

    const catId = BV.getParam('cat') || 'featured';
    const cat = BV.data.category(catId);
    const banner = document.getElementById('category-banner');
    const grid = document.getElementById('category-grid');
    const title = document.getElementById('category-title');

    if (!cat) {
      if (banner) {
        banner.innerHTML =
          '<div class="empty-state"><i class="fas fa-book"></i><h2>Category not found</h2>' +
          `<p>Try our <a href="${BV.pageUrl('products.html')}">book collections</a>.</p></div>`;
      }
      return;
    }

    document.title = cat.name + ' — BookVista';
    if (title) title.textContent = cat.name;

    if (banner) {
      banner.innerHTML = `
        <img src="${BV.asset(cat.hero)}" alt="${BV.escapeHtml(cat.name)}">
        <div class="banner-text">
          <h1>${BV.escapeHtml(cat.name)}</h1>
          <p>${BV.escapeHtml(cat.description)}</p>
        </div>`;
    }

    if (grid) {
      grid.className = 'book-grid';
      BV.cards.renderBooks(BV.data.byCategory(catId), grid);
    }

    // Cross-links to the other categories
    const chips = document.getElementById('category-chips');
    if (chips) {
      chips.innerHTML = BV.data.categories
        .map(
          (c) =>
            `<a class="chip ${c.id === catId ? 'is-current' : ''}" href="${BV.pageUrl('category.html', { cat: c.id })}">${BV.escapeHtml(
              c.name.replace(' Best Sellers', '')
            )}</a>`
        )
        .join('');
    }
  };
})();
