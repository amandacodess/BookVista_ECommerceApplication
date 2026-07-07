/* ============================================================
   utils.js — shared helpers on the global `BV` namespace.
   No backend, no external calls. Pure frontend utilities.
   ============================================================ */
(function () {
  'use strict';

  // Resolve the frontend root from this script's own URL so that asset and
  // page links work from any page depth (index.html or pages/*.html) and
  // whether opened via http:// or file://.
  const selfSrc =
    (document.currentScript && document.currentScript.src) ||
    (function () {
      const s = document.querySelectorAll('script');
      for (const el of s) if (el.src && /assets\/js\/utils\.js/.test(el.src)) return el.src;
      return '';
    })();
  const ROOT = selfSrc.replace(/assets\/js\/utils\.js.*$/, '');

  const BV = window.BV || {};

  BV.ROOT = ROOT;

  /** Absolute URL for an asset stored relative to the frontend root. */
  BV.asset = function (path) {
    if (!path) return '';
    if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
    return ROOT + String(path).replace(/^\.?\//, '');
  };

  /** Absolute URL for a page in /pages, with optional query params. */
  BV.pageUrl = function (name, params) {
    let url = ROOT + 'pages/' + name;
    if (params) {
      const q = Object.entries(params)
        .filter(([, v]) => v != null && v !== '')
        .map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(v))
        .join('&');
      if (q) url += '?' + q;
    }
    return url;
  };

  BV.homeUrl = ROOT + 'index.html';

  /** Format a rupee price. */
  BV.formatPrice = function (n) {
    const value = typeof n === 'number' ? n : parseInt(String(n).replace(/[^\d]/g, ''), 10) || 0;
    return '₹' + value.toLocaleString('en-IN');
  };

  /** Read a query-string parameter. */
  BV.getParam = function (key) {
    return new URLSearchParams(window.location.search).get(key);
  };

  /** Escape user/content text before injecting as HTML. */
  BV.escapeHtml = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  /** Tiny localStorage wrapper that never throws. */
  BV.store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        /* storage full / unavailable — ignore */
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch (e) {
        /* ignore */
      }
    },
  };

  /** Transient toast notification. */
  let toastTimer;
  BV.toast = function (message) {
    let el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    // force reflow so the transition replays
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  };

  /** Simple event bus for cross-module updates (e.g. wishlist changes). */
  BV.bus = (function () {
    const map = {};
    return {
      on(evt, fn) {
        (map[evt] = map[evt] || []).push(fn);
      },
      emit(evt, payload) {
        (map[evt] || []).forEach((fn) => {
          try {
            fn(payload);
          } catch (e) {
            /* ignore listener errors */
          }
        });
      },
    };
  })();

  window.BV = BV;
})();
