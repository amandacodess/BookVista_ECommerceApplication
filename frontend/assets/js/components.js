/* ============================================================
   components.js — injects reusable HTML partials
   (navbar, footer, chatbot widget) into [data-include] slots.

   Partials live in /components and use a {{ROOT}} token that is
   rewritten to the site root so links resolve from any page depth.
   If a partial cannot be fetched (e.g. opened directly via file://),
   a JS fallback renders the same markup so the page never breaks.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  const partialCache = {};

  async function fetchPartial(name) {
    if (partialCache[name]) return partialCache[name];
    const res = await fetch(BV.ROOT + 'components/' + name + '.html', { cache: 'no-cache' });
    if (!res.ok) throw new Error('partial ' + name + ' -> ' + res.status);
    partialCache[name] = await res.text();
    return partialCache[name];
  }

  // ---- JS fallbacks (kept in sync with /components/*.html) ----
  const fallbacks = {
    navbar: () => `
      <header class="site-header">
        <button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">
          <i class="fas fa-bars"></i>
        </button>
        <a href="{{ROOT}}index.html#home" class="logo"><i class="fas fa-book"></i> BookVista</a>
        <nav class="navbar" aria-label="Primary">
          <a href="{{ROOT}}index.html#home">Home</a>
          <a href="{{ROOT}}index.html#about">About</a>
          <a href="{{ROOT}}pages/products.html">Products</a>
          <a href="{{ROOT}}pages/chatbot.html">Assistant</a>
          <a href="{{ROOT}}index.html#contact">Contact</a>
        </nav>
        <div class="icons">
          <div class="search-wrap">
            <button class="js-search-toggle" aria-label="Search books" aria-expanded="false"><i class="fas fa-search"></i></button>
            <div class="search-panel" role="dialog" aria-label="Search books">
              <input type="search" class="js-search-input" placeholder="Search books or authors…" aria-label="Search books">
              <div class="search-results js-search-results"></div>
            </div>
          </div>
          <a href="{{ROOT}}pages/wishlist.html" aria-label="Wishlist"><i class="fas fa-heart"></i><span class="icon-badge js-wishlist-badge">0</span></a>
          <button class="js-cart-toggle" aria-label="Open cart"><i class="fas fa-shopping-cart"></i><span class="icon-badge js-cart-badge">0</span></button>
          <a href="{{ROOT}}pages/login.html" aria-label="Account"><i class="fas fa-user"></i></a>
        </div>
      </header>`,
    footer: () => `
      <footer class="site-footer">
        <div class="footer-content">
          <div class="footer-section about">
            <h2>BookVista</h2>
            <p>Here at BookVista, you get a vast selection of books and so much more.</p>
          </div>
          <div class="footer-section links">
            <h2>Quick Links</h2>
            <ul>
              <li><a href="{{ROOT}}index.html#home">Home</a></li>
              <li><a href="{{ROOT}}index.html#about">About</a></li>
              <li><a href="{{ROOT}}pages/products.html">Products</a></li>
              <li><a href="{{ROOT}}pages/chatbot.html">Assistant</a></li>
              <li><a href="{{ROOT}}index.html#contact">Contact</a></li>
            </ul>
          </div>
          <div class="footer-section contact">
            <h2>Contact Us</h2>
            <ul>
              <li><i class="fas fa-map-marker-alt"></i> 123 Civil Lines, Delhi</li>
              <li><i class="fas fa-phone-alt"></i> +91 9001928983</li>
              <li><i class="fas fa-envelope"></i> bookvista@gmail.com</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2025 BookVista. All rights reserved.</p>
          <div class="socials">
            <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
            <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </footer>`,
  };

  function applyTokens(html) {
    return html.replace(/\{\{ROOT\}\}/g, BV.ROOT);
  }

  async function renderSlot(slot) {
    const name = slot.getAttribute('data-include');
    let html;
    try {
      html = await fetchPartial(name);
    } catch (e) {
      html = fallbacks[name] ? fallbacks[name]() : '';
    }
    slot.outerHTML = applyTokens(html);
  }

  BV.components = {
    /** Replace every [data-include] placeholder with its partial. */
    async inject() {
      const slots = Array.from(document.querySelectorAll('[data-include]'));
      await Promise.all(slots.map(renderSlot));
      this.markActiveNav();
    },

    /** Highlight the nav link matching the current page. */
    markActiveNav() {
      const path = window.location.pathname.split('/').pop() || 'index.html';
      const hash = window.location.hash;
      document.querySelectorAll('.navbar a').forEach((a) => {
        const href = a.getAttribute('href') || '';
        if (
          (path.startsWith('products') && href.includes('products.html')) ||
          (path.startsWith('chatbot') && href.includes('chatbot.html')) ||
          (path === 'index.html' && href.includes('index.html') && (!hash || href.includes(hash)))
        ) {
          a.classList.add('active');
        }
      });
    },
  };
})();
