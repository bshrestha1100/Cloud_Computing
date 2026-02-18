const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, 'grocery.db');
const db = new Database(DB_PATH);

// Enable WAL mode for better concurrent performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// ===== CREATE TABLES =====
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    unit TEXT NOT NULL,
    emoji TEXT NOT NULL,
    rating REAL DEFAULT 4.5,
    in_stock INTEGER DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS cart_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    added_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    total REAL NOT NULL,
    status TEXT DEFAULT 'confirmed',
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id TEXT NOT NULL,
    product_id INTEGER NOT NULL,
    product_name TEXT NOT NULL,
    product_emoji TEXT NOT NULL,
    price REAL NOT NULL,
    quantity INTEGER NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
  );
`);

// ===== SEED PRODUCTS =====
const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get();

if (productCount.count === 0) {
    const insertProduct = db.prepare(`
    INSERT INTO products (id, name, category, price, unit, emoji, rating, in_stock)
    VALUES (@id, @name, @category, @price, @unit, @emoji, @rating, @in_stock)
  `);

    const seedProducts = [
        // Fruits
        { id: 1, name: 'Fresh Apples', category: 'fruits', price: 1.99, unit: 'per lb', emoji: '🍎', rating: 4.8, in_stock: 1 },
        { id: 2, name: 'Bananas', category: 'fruits', price: 0.59, unit: 'per lb', emoji: '🍌', rating: 4.6, in_stock: 1 },
        { id: 3, name: 'Strawberries', category: 'fruits', price: 3.49, unit: 'per pint', emoji: '🍓', rating: 4.9, in_stock: 1 },
        { id: 4, name: 'Oranges', category: 'fruits', price: 2.29, unit: 'per lb', emoji: '🍊', rating: 4.7, in_stock: 1 },
        { id: 5, name: 'Grapes', category: 'fruits', price: 2.99, unit: 'per lb', emoji: '🍇', rating: 4.5, in_stock: 0 },
        { id: 6, name: 'Watermelon', category: 'fruits', price: 5.99, unit: 'each', emoji: '🍉', rating: 4.8, in_stock: 1 },
        // Vegetables
        { id: 7, name: 'Broccoli', category: 'vegetables', price: 1.79, unit: 'per head', emoji: '🥦', rating: 4.4, in_stock: 1 },
        { id: 8, name: 'Carrots', category: 'vegetables', price: 1.29, unit: 'per lb', emoji: '🥕', rating: 4.6, in_stock: 1 },
        { id: 9, name: 'Tomatoes', category: 'vegetables', price: 2.49, unit: 'per lb', emoji: '🍅', rating: 4.7, in_stock: 1 },
        { id: 10, name: 'Spinach', category: 'vegetables', price: 2.99, unit: 'per bag', emoji: '🌿', rating: 4.5, in_stock: 1 },
        { id: 11, name: 'Bell Peppers', category: 'vegetables', price: 1.49, unit: 'each', emoji: '🫑', rating: 4.3, in_stock: 1 },
        { id: 12, name: 'Potatoes', category: 'vegetables', price: 3.99, unit: '5 lb bag', emoji: '🥔', rating: 4.6, in_stock: 1 },
        // Dairy
        { id: 13, name: 'Whole Milk', category: 'dairy', price: 3.49, unit: 'per gallon', emoji: '🥛', rating: 4.8, in_stock: 1 },
        { id: 14, name: 'Cheddar Cheese', category: 'dairy', price: 4.99, unit: 'per block', emoji: '🧀', rating: 4.9, in_stock: 1 },
        { id: 15, name: 'Greek Yogurt', category: 'dairy', price: 1.99, unit: 'per cup', emoji: '🍦', rating: 4.7, in_stock: 1 },
        { id: 16, name: 'Butter', category: 'dairy', price: 3.29, unit: 'per pack', emoji: '🧈', rating: 4.6, in_stock: 1 },
        // Bakery
        { id: 17, name: 'Sourdough Bread', category: 'bakery', price: 4.49, unit: 'per loaf', emoji: '🍞', rating: 4.9, in_stock: 1 },
        { id: 18, name: 'Croissants', category: 'bakery', price: 2.99, unit: 'pack of 4', emoji: '🥐', rating: 4.8, in_stock: 1 },
        { id: 19, name: 'Bagels', category: 'bakery', price: 3.49, unit: 'pack of 6', emoji: '🥯', rating: 4.5, in_stock: 1 },
        { id: 20, name: 'Muffins', category: 'bakery', price: 3.99, unit: 'pack of 4', emoji: '🧁', rating: 4.7, in_stock: 0 },
        // Beverages
        { id: 21, name: 'Orange Juice', category: 'beverages', price: 3.99, unit: 'per carton', emoji: '🧃', rating: 4.6, in_stock: 1 },
        { id: 22, name: 'Sparkling Water', category: 'beverages', price: 1.49, unit: 'per bottle', emoji: '💧', rating: 4.4, in_stock: 1 },
        { id: 23, name: 'Green Tea', category: 'beverages', price: 4.99, unit: 'per box', emoji: '🍵', rating: 4.8, in_stock: 1 },
        { id: 24, name: 'Coffee Beans', category: 'beverages', price: 8.99, unit: 'per bag', emoji: '☕', rating: 4.9, in_stock: 1 },
        // Snacks
        { id: 25, name: 'Potato Chips', category: 'snacks', price: 2.99, unit: 'per bag', emoji: '🥔', rating: 4.5, in_stock: 1 },
        { id: 26, name: 'Mixed Nuts', category: 'snacks', price: 6.99, unit: 'per jar', emoji: '🥜', rating: 4.7, in_stock: 1 },
        { id: 27, name: 'Dark Chocolate', category: 'snacks', price: 3.49, unit: 'per bar', emoji: '🍫', rating: 4.8, in_stock: 1 },
        { id: 28, name: 'Popcorn', category: 'snacks', price: 1.99, unit: 'per bag', emoji: '🍿', rating: 4.4, in_stock: 1 },
        // Meat & Fish
        { id: 29, name: 'Chicken Breast', category: 'meat', price: 5.99, unit: 'per lb', emoji: '🍗', rating: 4.7, in_stock: 1 },
        { id: 30, name: 'Salmon Fillet', category: 'meat', price: 9.99, unit: 'per lb', emoji: '🐟', rating: 4.9, in_stock: 1 },
        { id: 31, name: 'Ground Beef', category: 'meat', price: 4.99, unit: 'per lb', emoji: '🥩', rating: 4.6, in_stock: 1 },
        { id: 32, name: 'Shrimp', category: 'meat', price: 7.99, unit: 'per lb', emoji: '🦐', rating: 4.8, in_stock: 0 },
    ];

    const insertMany = db.transaction((products) => {
        for (const p of products) insertProduct.run(p);
    });
    insertMany(seedProducts);
    console.log(`✅ Seeded ${seedProducts.length} products into database`);
}

module.exports = db;
