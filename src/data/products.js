export const categories = [
  { id: 'all', label: 'All', emoji: '🛒' },
  { id: 'fruits', label: 'Fruits', emoji: '🍎' },
  { id: 'vegetables', label: 'Vegetables', emoji: '🥦' },
  { id: 'dairy', label: 'Dairy', emoji: '🥛' },
  { id: 'bakery', label: 'Bakery', emoji: '🍞' },
  { id: 'beverages', label: 'Beverages', emoji: '🧃' },
  { id: 'snacks', label: 'Snacks', emoji: '🍿' },
  { id: 'meat', label: 'Meat & Fish', emoji: '🥩' },
];

export const products = [
  // Fruits
  { id: 1, name: 'Fresh Apples', category: 'fruits', price: 1.99, unit: 'per lb', emoji: '🍎', rating: 4.8, inStock: true },
  { id: 2, name: 'Bananas', category: 'fruits', price: 0.59, unit: 'per lb', emoji: '🍌', rating: 4.6, inStock: true },
  { id: 3, name: 'Strawberries', category: 'fruits', price: 3.49, unit: 'per pint', emoji: '🍓', rating: 4.9, inStock: true },
  { id: 4, name: 'Oranges', category: 'fruits', price: 2.29, unit: 'per lb', emoji: '🍊', rating: 4.7, inStock: true },
  { id: 5, name: 'Grapes', category: 'fruits', price: 2.99, unit: 'per lb', emoji: '🍇', rating: 4.5, inStock: false },
  { id: 6, name: 'Watermelon', category: 'fruits', price: 5.99, unit: 'each', emoji: '🍉', rating: 4.8, inStock: true },

  // Vegetables
  { id: 7, name: 'Broccoli', category: 'vegetables', price: 1.79, unit: 'per head', emoji: '🥦', rating: 4.4, inStock: true },
  { id: 8, name: 'Carrots', category: 'vegetables', price: 1.29, unit: 'per lb', emoji: '🥕', rating: 4.6, inStock: true },
  { id: 9, name: 'Tomatoes', category: 'vegetables', price: 2.49, unit: 'per lb', emoji: '🍅', rating: 4.7, inStock: true },
  { id: 10, name: 'Spinach', category: 'vegetables', price: 2.99, unit: 'per bag', emoji: '🌿', rating: 4.5, inStock: true },
  { id: 11, name: 'Bell Peppers', category: 'vegetables', price: 1.49, unit: 'each', emoji: '🫑', rating: 4.3, inStock: true },
  { id: 12, name: 'Potatoes', category: 'vegetables', price: 3.99, unit: '5 lb bag', emoji: '🥔', rating: 4.6, inStock: true },

  // Dairy
  { id: 13, name: 'Whole Milk', category: 'dairy', price: 3.49, unit: 'per gallon', emoji: '🥛', rating: 4.8, inStock: true },
  { id: 14, name: 'Cheddar Cheese', category: 'dairy', price: 4.99, unit: 'per block', emoji: '🧀', rating: 4.9, inStock: true },
  { id: 15, name: 'Greek Yogurt', category: 'dairy', price: 1.99, unit: 'per cup', emoji: '🍦', rating: 4.7, inStock: true },
  { id: 16, name: 'Butter', category: 'dairy', price: 3.29, unit: 'per pack', emoji: '🧈', rating: 4.6, inStock: true },

  // Bakery
  { id: 17, name: 'Sourdough Bread', category: 'bakery', price: 4.49, unit: 'per loaf', emoji: '🍞', rating: 4.9, inStock: true },
  { id: 18, name: 'Croissants', category: 'bakery', price: 2.99, unit: 'pack of 4', emoji: '🥐', rating: 4.8, inStock: true },
  { id: 19, name: 'Bagels', category: 'bakery', price: 3.49, unit: 'pack of 6', emoji: '🥯', rating: 4.5, inStock: true },
  { id: 20, name: 'Muffins', category: 'bakery', price: 3.99, unit: 'pack of 4', emoji: '🧁', rating: 4.7, inStock: false },

  // Beverages
  { id: 21, name: 'Orange Juice', category: 'beverages', price: 3.99, unit: 'per carton', emoji: '🧃', rating: 4.6, inStock: true },
  { id: 22, name: 'Sparkling Water', category: 'beverages', price: 1.49, unit: 'per bottle', emoji: '💧', rating: 4.4, inStock: true },
  { id: 23, name: 'Green Tea', category: 'beverages', price: 4.99, unit: 'per box', emoji: '🍵', rating: 4.8, inStock: true },
  { id: 24, name: 'Coffee Beans', category: 'beverages', price: 8.99, unit: 'per bag', emoji: '☕', rating: 4.9, inStock: true },

  // Snacks
  { id: 25, name: 'Potato Chips', category: 'snacks', price: 2.99, unit: 'per bag', emoji: '🥔', rating: 4.5, inStock: true },
  { id: 26, name: 'Mixed Nuts', category: 'snacks', price: 6.99, unit: 'per jar', emoji: '🥜', rating: 4.7, inStock: true },
  { id: 27, name: 'Dark Chocolate', category: 'snacks', price: 3.49, unit: 'per bar', emoji: '🍫', rating: 4.8, inStock: true },
  { id: 28, name: 'Popcorn', category: 'snacks', price: 1.99, unit: 'per bag', emoji: '🍿', rating: 4.4, inStock: true },

  // Meat & Fish
  { id: 29, name: 'Chicken Breast', category: 'meat', price: 5.99, unit: 'per lb', emoji: '🍗', rating: 4.7, inStock: true },
  { id: 30, name: 'Salmon Fillet', category: 'meat', price: 9.99, unit: 'per lb', emoji: '🐟', rating: 4.9, inStock: true },
  { id: 31, name: 'Ground Beef', category: 'meat', price: 4.99, unit: 'per lb', emoji: '🥩', rating: 4.6, inStock: true },
  { id: 32, name: 'Shrimp', category: 'meat', price: 7.99, unit: 'per lb', emoji: '🦐', rating: 4.8, inStock: false },
];
