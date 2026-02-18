document.addEventListener('DOMContentLoaded', () => {
    const cartIcon = document.getElementById('cart-icon');
    const checkoutForm = document.getElementById('checkout-form');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartItemsList = document.querySelector('.cart-items');
    const totalAmountElement = document.getElementById('total-amount');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    function updateCart() {
        cartItemsList.innerHTML = '';
        if (cart.length === 0) {
            totalAmountElement.textContent = `₹0`; // Show total as ₹0 when cart is empty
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
            totalAmountElement.textContent = `₹${total}`;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function removeItem(itemId) {
        const index = cart.findIndex(item => item.id === itemId);
        if (index !== -1) {
            const removedItem = cart.splice(index, 1)[0];
            total -= removedItem.price * removedItem.quantity;
            updateCart();
        }
    }

    function clearForm() {
        checkoutForm.reset(); // Resets all form fields
    }

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevents form submission for demonstration

        // Simulate placing order action here
        // Assuming successful order placement:
        alert('Order placed successfully!'); // You can replace this with actual order processing logic

        clearForm(); // Clear form fields after successful order placement
        cart = []; // Clear cart items
        total = 0;
        updateCart(); // Update cart display after clearing

        cartSidebar.classList.remove('active'); // Close cart sidebar after placing order
    });

    cartIcon.addEventListener('click', () => {
        cartSidebar.classList.toggle('active');
    });

    updateCart();
});

