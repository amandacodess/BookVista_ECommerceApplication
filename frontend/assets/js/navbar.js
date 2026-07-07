/* ============================================================
   navbar.js — mobile menu toggle + search panel open/close.
   Runs after the navbar partial is injected.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  BV.navbar = {
    init() {
      const toggle = document.querySelector('.nav-toggle');
      const nav = document.querySelector('.navbar');
      if (toggle && nav) {
        toggle.addEventListener('click', () => {
          const open = nav.classList.toggle('open');
          toggle.setAttribute('aria-expanded', String(open));
        });
        // close menu when a link is chosen (mobile)
        nav.addEventListener('click', (e) => {
          if (e.target.tagName === 'A') {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
          }
        });
      }

      // Search panel open/close
      const searchToggle = document.querySelector('.js-search-toggle');
      const panel = document.querySelector('.search-panel');
      const input = document.querySelector('.js-search-input');
      if (searchToggle && panel) {
        searchToggle.addEventListener('click', (e) => {
          e.stopPropagation();
          const show = panel.classList.toggle('show');
          searchToggle.setAttribute('aria-expanded', String(show));
          if (show && input) input.focus();
        });
        document.addEventListener('click', (e) => {
          if (!panel.contains(e.target) && e.target !== searchToggle) {
            panel.classList.remove('show');
            searchToggle.setAttribute('aria-expanded', 'false');
          }
        });
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            panel.classList.remove('show');
            searchToggle.setAttribute('aria-expanded', 'false');
          }
        });
      }
    },
  };
})();
