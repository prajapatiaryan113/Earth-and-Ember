// cart.js

const Cart = {
  getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
  },

  addToCart(productId, quantity = 1) {
    let cart = this.getCart();
    const product = getProductById(productId); // From products-data.js

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    this.updateCartUI();
  },

  removeFromCart(productId) {
    let cart = this.getCart();
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    this.updateCartUI();
  },

  updateQuantity(productId, newQty) {
    let cart = this.getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
      item.quantity = parseInt(newQty);
      if (item.quantity <= 0) {
        this.removeFromCart(productId);
        return;
      }
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    this.updateCartUI();
  },

  getCartTotal() {
    return this.getCart().reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  clearCart() {
    localStorage.removeItem('cart');
    this.updateCartUI();
  },

  // Updates any cart badges/totals visible globally
  updateCartUI() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const totalItems = this.getCart().reduce((acc, item) => acc + item.quantity, 0);
    
    cartCountElements.forEach(el => {
      el.textContent = totalItems;
    });
  }
};

// Initialize global cart badges on page load
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateCartUI();
});