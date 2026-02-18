const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/products — list all products with optional filters
router.get('/', (req, res) => {
    const { category, search } = req.query;

    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category && category !== 'all') {
        query += ' AND category = ?';
        params.push(category);
    }

    if (search) {
        query += ' AND name LIKE ?';
        params.push(`%${search}%`);
    }

    query += ' ORDER BY category, name';

    try {
        const products = db.prepare(query).all(...params);
        // Convert SQLite integer booleans to JS booleans
        const formatted = products.map(p => ({ ...p, inStock: p.in_stock === 1 }));
        res.json({ success: true, data: formatted, count: formatted.length });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// GET /api/products/:id — get single product
router.get('/:id', (req, res) => {
    try {
        const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, error: 'Product not found' });
        }
        res.json({ success: true, data: { ...product, inStock: product.in_stock === 1 } });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// PATCH /api/products/:id/stock — toggle stock status (admin)
router.patch('/:id/stock', (req, res) => {
    const { inStock } = req.body;
    if (typeof inStock !== 'boolean') {
        return res.status(400).json({ success: false, error: 'inStock must be a boolean' });
    }
    try {
        const result = db.prepare('UPDATE products SET in_stock = ? WHERE id = ?')
            .run(inStock ? 1 : 0, req.params.id);
        if (result.changes === 0) {
            return res.status(404).json({ success: false, error: 'Product not found' });
        }
        res.json({ success: true, message: `Stock updated` });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
