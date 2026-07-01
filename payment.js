// payment.js

const Payment = {
  processOrder(shippingDetails) {
    const cartItems = Cart.getCart();
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const order = {
      orderId: "EE-" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString(),
      items: cartItems,
      total: Cart.getCartTotal(),
      shipping: shippingDetails,
      status: "Pending"
    };

    // Save to user's order history
    const currentUser = Auth.getCurrentUser();
    if (currentUser) {
      const allOrders = JSON.parse(localStorage.getItem('orders')) || [];
      order.userEmail = currentUser.email;
      allOrders.push(order);
      localStorage.setItem('orders', JSON.stringify(allOrders));
    }

    // Clear cart and head to success screen / index
    Cart.clearCart();
    alert(`Order ${order.orderId} placed successfully! Thank you for supporting Earth & Ember.`);
    window.location.href = currentUser ? 'user-orders.html' : 'index.html';
  }
};