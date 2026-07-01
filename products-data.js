// products-data.js

const DEFAULT_PRODUCTS = [
  {
    id: "p1",
    name: "Rustic Terracotta Vase",
    price: 349.00, // Rupee Price
    category: "Vases",
    image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=600&q=80",
    description: "Hand-thrown terracotta vase with a textured finish, perfect for dried botanicals.",
    stock: 12,
    featured: true
  },
  {
    id: "p2",
    name: "Obsidian Speckled Mug",
    price: 185.00, // Rupee Price
    category: "Drinkware",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
    description: "Ergonomic ceramic mug finished with a deep obsidian glaze and iron speckles.",
    stock: 25,
    featured: true
  },
  {
    id: "p3",
    name: "Ember Ceramic Incense Holder",
    price: 1200.00, // Rupee Price
    category: "Home Decor",
    image: "https://images.unsplash.com/photo-1603006905393-0d29487c923d?auto=format&fit=crop&w=600&q=80",
    description: "Minimalist ash-catching dish designed for standard incense sticks.",
    stock: 8,
    featured: false
  },
  {
    id: "p4",
    name: "Sandstone Serving Bowl",
    price: 4200.00, // Rupee Price
    category: "Tableware",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80",
    description: "Large, durable stoneware bowl ideal for family-style meals or centerpieces.",
    stock: 5,
    featured: true
  }
];

// Initialize local storage products if empty
if (!localStorage.getItem('store_products')) {
  localStorage.setItem('store_products', JSON.stringify(DEFAULT_PRODUCTS));
}

function getAllProducts() {
  return JSON.parse(localStorage.getItem('store_products'));
}

function getProductById(id) {
  const products = getAllProducts();
  return products.find(product => product.id === id);
}

function getFeaturedProducts() {
  const products = getAllProducts();
  return products.filter(product => product.featured);
}