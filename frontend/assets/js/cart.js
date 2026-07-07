/* ============================================================
   cart.js — shopping cart in localStorage + slide-in sidebar.
   No backend: the cart lives entirely in the browser.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;
  const KEY = 'bv_cart';

  function read() {
    return BV.store.get(KEY, []);
  }
  function write(cart) {
    BV.store.set(KEY, cart);
    BV.bus.emit('cart:change', cart);
  }

  const cart = {
    items: read,
    total() {
      return read().reduce((s, i) => s + i.price * i.quantity, 0);
    },
    count() {
      return read().reduce((s, i) => s + i.quantity, 0);
    },
    add(book) {
      const list = read();
      const existing = list.find((i) => i.id === book.id);
      if (existing) existing.quantity += 1;
      else list.push({ id: book.id, name: book.title, price: book.price, image: book.image, quantity: 1 });
      write(list);
    },
    remove(id) {
      write(read().filter((i) => i.id !== id));
    },
    clear() {
      write([]);
    },
  };

  function ensureSidebar() {
    if (document.querySelector('.cart-sidebar')) return;
    const overlay = document.createElement('div');
    overlay.className = 'cart-overlay js-cart-overlay';
    const aside = document.createElement('aside');
    aside.className = 'cart-sidebar';
    aside.setAttribute('aria-label', 'Shopping cart');
    aside.innerHTML = `
      <h2>Your Cart <button class="cart-close js-cart-close" aria-label="Close cart"><i class="fas fa-times"></i></button></h2>
      <ul class="cart-items js-cart-items"></ul>
      <p class="total-price js-cart-total">Total: ₹0</p>
      <a href="${BV.pageUrl('checkout.html')}" class="btn btn--block">Checkout</a>`;
    document.body.appendChild(overlay);
    document.body.appendChild(aside);

    aside.querySelector('.js-cart-close').addEventListener('click', () => BV.cart.close());
    overlay.addEventListener('click', () => BV.cart.close());
  }

  function renderSidebar() {
    const list = document.querySelector('.js-cart-items');
    const totalEl = document.querySelector('.js-cart-total');
    if (!list || !totalEl) return;
    const items = read();
    if (!items.length) {
      list.innerHTML = '<li class="cart-empty">Your cart is empty.</li>';
    } else {
      list.innerHTML = items
        .map(
          (i) => `
          <li>
            <span>${BV.escapeHtml(i.name)} · ${BV.formatPrice(i.price)} × ${i.quantity}</span>
            <button class="btn-remove js-cart-remove" data-id="${i.id}">Remove</button>
          </li>`
        )
        .join('');
    }
    totalEl.textContent = 'Total: ' + BV.formatPrice(cart.total());
  }

  function updateBadge() {
    const badge = document.querySelector('.js-cart-badge');
    if (!badge) return;
    const n = cart.count();
    badge.textContent = n;
    badge.classList.toggle('show', n > 0);
  }

  BV.cart = {
    data: cart,
    add(book) {
      cart.add(book);
      this.open();
    },
    open() {
      ensureSidebar();
      renderSidebar();
      document.querySelector('.cart-sidebar').classList.add('active');
      document.querySelector('.js-cart-overlay').classList.add('active');
    },
    close() {
      const s = document.querySelector('.cart-sidebar');
      const o = document.querySelector('.js-cart-overlay');
      if (s) s.classList.remove('active');
      if (o) o.classList.remove('active');
    },
    init() {
      ensureSidebar();
      updateBadge();
      renderSidebar();

      const toggle = document.querySelector('.js-cart-toggle');
      if (toggle) toggle.addEventListener('click', () => this.open());

      document.addEventListener('click', (e) => {
        const rm = e.target.closest('.js-cart-remove');
        if (rm) {
          cart.remove(rm.getAttribute('data-id'));
        }
      });

      BV.bus.on('cart:change', () => {
        updateBadge();
        renderSidebar();
      });
    },
  };
})();
