// add-product.js — admin product management backed by the FastAPI admin API.
// Requires being logged in as an admin (token stored by api.js / BV).

document.addEventListener('DOMContentLoaded', async () => {
  const productList = document.getElementById('productList');
  const addProductForm = document.getElementById('addProductForm');

  // Guard: only admins may use this page.
  if (!BV.isAdmin()) {
    alert('Admin access required. Please log in as an admin.');
    window.location.href = '../pages/login.html';
    return;
  }

  async function renderProducts() {
    let products = [];
    try {
      products = await BV.listProducts();
    } catch (err) {
      console.error('Error fetching products:', err);
    }
    productList.innerHTML = '';
    products.forEach((product) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${product.name}</td>
        <td>₹${product.price}</td>
        <td>${product.description || ''}</td>
        <td><img src="${product.image || ''}" alt="${product.name}" style="max-width: 100px;"></td>
        <td><button data-id="${product.id}" class="btn-delete">Delete</button></td>
      `;
      productList.appendChild(row);
    });

    productList.querySelectorAll('.btn-delete').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!confirm('Delete this product?')) return;
        try {
          await BV.admin.deleteProduct(btn.dataset.id);
          await renderProducts();
        } catch (err) {
          alert(err.message || 'Failed to delete product.');
        }
      });
    });
  }

  await renderProducts();

  addProductForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(addProductForm);
    const productData = {
      name: formData.get('productName'),
      price: parseFloat(formData.get('productPrice')) || 0,
      description: formData.get('productDescription'),
      image: formData.get('productImage'),
      category: formData.get('productCategory') || 'general',
    };

    try {
      await BV.admin.createProduct(productData);
      addProductForm.reset();
      await renderProducts();
    } catch (err) {
      alert(err.message || 'Failed to add product.');
    }
  });
});
