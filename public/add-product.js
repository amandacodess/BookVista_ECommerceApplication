document.addEventListener('DOMContentLoaded', async () => {
    const productList = document.getElementById('productList');
  
    // Function to fetch products from server
    async function fetchProducts() {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const products = await response.json();
        return products;
      } catch (error) {
        console.error('Error fetching products:', error);
        return [];
      }
    }
  
    // Function to render products in the table
    async function renderProducts() {
      const products = await fetchProducts();
      productList.innerHTML = ''; // Clear previous content
      products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${product.productName}</td>
          <td>${product.productPrice}</td>
          <td>${product.productDescription}</td>
          <td><img src="${product.productImage}" alt="${product.productName}" style="max-width: 100px;"></td>
          <td><button onclick="editProduct('${product._id}')">Edit</button></td>
        `;
        productList.appendChild(row);
      });
    }
  
    // Initial render of products
    await renderProducts();
  
    // Example function for editing a product
    window.editProduct = function(productId) {
      // Implement your edit logic here, e.g., redirect to edit page or show modal
      console.log('Editing product:', productId);
    };
  
    // Example of handling form submission (to be implemented)
    const addProductForm = document.getElementById('addProductForm');
    addProductForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const formData = new FormData(addProductForm);
      const productData = {
        productName: formData.get('productName'),
        productPrice: formData.get('productPrice'),
        productDescription: formData.get('productDescription'),
        productImage: formData.get('productImage')
      };
  
      try {
        const response = await fetch('/api/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(productData)
        });
        if (!response.ok) {
          throw new Error('Failed to add product');
        }
        // Clear form fields and re-render products
        addProductForm.reset();
        await renderProducts();
      } catch (error) {
        console.error('Error adding product:', error);
      }
    });
  });
  