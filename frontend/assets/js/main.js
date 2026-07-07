/* ============================================================
   main.js — per-page bootstrap.
   1. inject shared components (navbar/footer)
   2. load the JSON catalogue
   3. wire up navbar, search, wishlist, cart, carousels
   4. run the page-specific initialiser (window.__pageInit)

   Page scripts register a function on window.__pageInit; it runs
   once components + data are ready.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  async function boot() {
    // 1. Inject navbar/footer partials (independent of data).
    try {
      await BV.components.inject();
    } catch (e) {
      console.error('[BookVista] component injection failed', e);
    }

    // 2. Load the catalogue (needed by search, cards, page scripts).
    let dataOk = true;
    try {
      await BV.data.load();
    } catch (e) {
      dataOk = false;
    }

    // 3. Shared header/behaviour wiring.
    if (BV.navbar) BV.navbar.init();
    if (BV.search) BV.search.init();
    if (BV.wishlist) BV.wishlist.init();
    if (BV.cart) BV.cart.init();
    if (BV.carousel) BV.carousel.init();

    // 4. Page-specific rendering.
    if (typeof window.__pageInit === 'function') {
      try {
        window.__pageInit({ dataOk });
      } catch (e) {
        console.error('[BookVista] page init failed', e);
      }
    }

    if (!dataOk) {
      BV.toast('Could not load the book catalogue. Please run the site from a local server.');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
