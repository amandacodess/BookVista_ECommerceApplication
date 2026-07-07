const  sideMenu = document.querySelector('aside');
const menuBtn = document.querySelector('#menu_bar');
const closeBtn = document.querySelector('#close_btn');
const themeToggler = document.querySelector('.theme-toggler');

menuBtn.addEventListener('click',()=>{
       sideMenu.style.display = "block"
})
closeBtn.addEventListener('click',()=>{
    sideMenu.style.display = "none"
})

themeToggler.addEventListener('click',()=>{
     document.body.classList.toggle('dark-theme-variables')
     themeToggler.querySelector('span:nth-child(1)').classList.toggle('active')
     themeToggler.querySelector('span:nth-child(2').classList.toggle('active')
})

// --- Real-time order notifications ------------------------------------------
// Connects to the backend Socket.IO server and prepends incoming orders to the
// Recent Orders table live. Requires api.js (BV) to be loaded on this page.
if (window.BV && BV.isAdmin && BV.isAdmin()) {
  const ordersBody = document.getElementById('recent-orders-body');

  BV.connectAdminSocket((order) => {
    // Small toast so the admin notices even if scrolled away.
    const toast = document.createElement('div');
    toast.textContent = `🛒 New order from ${order.username || 'a customer'} — ₹${order.total}`;
    Object.assign(toast.style, {
      position: 'fixed', top: '20px', right: '20px', zIndex: 9999,
      background: '#41f1b6', color: '#000', padding: '12px 18px',
      borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      fontWeight: '600',
    });
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);

    if (ordersBody) {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${order.item_count} item(s)</td>
        <td>Cash-on-Delivery</td>
        <td class="warning">Placed</td>
        <td class="primary">₹${order.total}</td>
      `;
      ordersBody.prepend(row);
    }
  });
}