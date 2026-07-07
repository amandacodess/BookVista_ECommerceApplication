/* ============================================================
   checkout.js — renders the cart and "places" an order entirely
   in the browser (localStorage). No backend.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;

  window.__pageInit = function () {
    const listEl = document.getElementById('checkout-items');
    const totalEl = document.getElementById('checkout-total');
    const form = document.getElementById('checkout-form');
    if (!listEl) return;

    function render() {
      const items = BV.cart.data.items();
      if (!items.length) {
        listEl.innerHTML = '<li class="cart-empty">Your cart is empty.</li>';
      } else {
        listEl.innerHTML = items
          .map(
            (i) => `
            <li>
              <span>${BV.escapeHtml(i.name)} · ${BV.formatPrice(i.price)} × ${i.quantity}</span>
              <button class="btn-remove js-cart-remove" data-id="${i.id}">Remove</button>
            </li>`
          )
          .join('');
      }
      if (totalEl) totalEl.textContent = BV.formatPrice(BV.cart.data.total());
    }

    render();
    BV.bus.on('cart:change', render);

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const items = BV.cart.data.items();
        if (!items.length) {
          BV.toast('Your cart is empty.');
          return;
        }
        const order = {
          id: 'BV' + Date.now(),
          placedAt: new Date().toISOString(),
          customer: {
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            address: form.address.value.trim(),
          },
          items,
          total: BV.cart.data.total(),
        };
        const orders = BV.store.get('bv_orders', []);
        orders.push(order);
        BV.store.set('bv_orders', orders);

        BV.cart.data.clear();
        form.reset();
        render();

        const done = document.getElementById('checkout-success');
        if (done) {
          done.style.display = 'block';
          done.innerHTML = `<i class="fas fa-check-circle"></i> Order <strong>${order.id}</strong> placed successfully! Total: ${BV.formatPrice(
            order.total
          )}.`;
        } else {
          BV.toast('Order placed successfully!');
        }
      });
    }
  };
})();
