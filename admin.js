// Add these functions to the bottom of your admin.js file

const AdminProducts = {
  addProduct(name, price, category, image, description, stock) {
    const products = getAllProducts();
    
    const newProduct = {
      id: "p-" + Date.now(), // Generate unique ID
      name,
      price: parseFloat(price),
      category,
      image: image || "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=600&q=80", // Default fallback image
      description,
      stock: parseInt(stock),
      featured: false
    };

    products.push(newProduct);
    localStorage.setItem('store_products', JSON.stringify(products));
    alert("Product added successfully!");
    location.reload(); // Refresh the page to show the new list
  },

  deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
      let products = getAllProducts();
      products = products.filter(product => product.id !== id);
      localStorage.setItem('store_products', JSON.stringify(products));
      alert("Product deleted!");
      location.reload(); // Refresh to update lists
    }
  }
};