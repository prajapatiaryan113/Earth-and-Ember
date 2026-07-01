// script.js

document.addEventListener('DOMContentLoaded', () => {
  // 1. Render Catalog on shop.html or index.html
  const shopGrid = document.getElementById('shop-grid');
  if (shopGrid) {
    const products = getAllProducts();
    shopGrid.innerHTML = products.map(prod => `
      <div class="product-card">
        <img src="${prod.image}" alt="${prod.name}">
        <h3>${prod.name}</h3>
        <p>₹${prod.price.toLocaleString('en-IN')}</p>
        <button onclick="Cart.addToCart('${prod.id}'); alert('Added to cart!');">Add to Cart</button>
        <a href="product.html?id=${prod.id}" style="text-align: center; margin-top: 0.5rem; text-decoration: none; color: var(--primary);">View Details</a>
      </div>
    `).join('');
  }

  // 2. Render Single Product Details on product.html
  const productDetailContainer = document.getElementById('product-detail');
  if (productDetailContainer) {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const product = getProductById(productId);

    if (product) {
      productDetailContainer.innerHTML = `
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
          <span class="category">${product.category}</span>
          <h2>${product.name}</h2>
          <p class="price">₹${product.price.toLocaleString('en-IN')}</p>
          <p class="description">${product.description}</p>
          <button id="add-to-cart-btn">Add to Cart</button>
        </div>
      `;
      document.getElementById('add-to-cart-btn').addEventListener('click', () => {
        Cart.addToCart(product.id);
        alert(`${product.name} added to cart!`);
      });
    } else {
      productDetailContainer.innerHTML = `<p>Product not found.</p>`;
    }
  }

  // 3. Render Cart on cart.html
  const cartTableBody = document.getElementById('cart-table-body');
  if (cartTableBody) {
    const cart = Cart.getCart();
    if (cart.length === 0) {
      cartTableBody.innerHTML = `<tr><td colspan="5">Your cart is empty.</td></tr>`;
    } else {
      cartTableBody.innerHTML = cart.map(item => `
        <tr>
          <td><img src="${item.image}" width="50" height="50" style="object-fit: cover; border-radius: 4px;"> ${item.name}</td>
          <td>₹${item.price.toLocaleString('en-IN')}</td>
          <td>
            <input type="number" value="${item.quantity}" min="1" style="width: 50px; padding: 0.2rem;" onchange="Cart.updateQuantity('${item.id}', this.value); location.reload();">
          </td>
          <td>₹${(item.price * item.quantity).toLocaleString('en-IN')}</td>
          <td><button style="width: auto; padding: 0.3rem 0.6rem; background: #d9534f;" onclick="Cart.removeFromCart('${item.id}'); location.reload();">Remove</button></td>
        </tr>
      `).join('');
      
      document.getElementById('cart-total').textContent = `₹${Cart.getCartTotal().toLocaleString('en-IN')}`;
    }
  }
});