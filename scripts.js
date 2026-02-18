document.addEventListener('DOMContentLoaded', () => {
    const cartIcon = document.getElementById('cart-icon');
    const addToCartBtn = document.getElementById('add-to-cart');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartItemsList = document.querySelector('.cart-items');
    const totalPriceElement = document.querySelector('.total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    function updateCart() {
        cartItemsList.innerHTML = '';
        if (cart.length === 0) {
            totalPriceElement.textContent = `Total: ₹0`; // Show total as ₹0 when cart is empty
        } else {
            cart.forEach(item => {
                const li = document.createElement('li');
                li.textContent = `${item.name} - ₹${item.price} x ${item.quantity}`;
                
                const removeBtn = document.createElement('button');
                removeBtn.textContent = 'Remove';
                removeBtn.classList.add('btn-remove');
                removeBtn.addEventListener('click', () => removeItem(item.id));
                
                li.appendChild(removeBtn);
                cartItemsList.appendChild(li);
            });
            totalPriceElement.textContent = `Total: ₹${total}`;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function addToCart(item) {
        const existingItem = cart.find(i => i.id === item.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push(item);
        }
        total += item.price;
        updateCart();
        cartSidebar.classList.add('active');
    }

    function removeItem(itemId) {
        const index = cart.findIndex(item => item.id === itemId);
        if (index !== -1) {
            const removedItem = cart.splice(index, 1)[0];
            total -= removedItem.price * removedItem.quantity;
            updateCart();
        }
    }

    cartIcon.addEventListener('click', () => {
        cartSidebar.classList.toggle('active');
    });

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const productName = document.querySelector('.product-info h1').textContent;
            const productPrice = parseInt(document.querySelector('.price').textContent.replace('₹', ''));
            const productId = cart.length + 1; // Generate a unique ID for each new item
            addToCart({ id: productId, name: productName, price: productPrice, quantity: 1 });
        });
    }

    updateCart();
});
