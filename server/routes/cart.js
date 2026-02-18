const express = require('express');
const router = express.Router();
const db = require('../db');

// Helper: get cart with product details
const getCartWithProducts = () => {
    return db.prepare(`
    SELECT 
      ci.id,
      ci.product_id,
      ci.quantity,
      ci.added_at,
      p.name,
      p.price,
      p.emoji,
      p.unit,
      p.category,
      p.in_stock
    FROM cart_items ci
    JOIN products p ON ci.product_id = p.id
    ORDER BY ci.added_at ASC
  `).all();
};

// GET /api/cart — get all cart items
router.get('/', (req, res) => {
    try {
        const items = getCartWithProducts();
        const formatted = items.map(i => ({
            ...i,
            inStock: i.in_stock === 1,
            subtotal: parseFloat((i.price * i.quantity).toFixed(2)),
        }));
        const total = formatted.reduce((sum, i) => sum + i.subtotal, 0);
        res.json({
            success: true,
            data: formatted,
            total: parseFloat(total.toFixed(2)),
            itemCount: formatted.reduce((sum, i) => sum + i.quantity, 0),
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// POST /api/cart — add item to cart (or increment if exists)
router.post('/', (req, res) => {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
        return res.status(400).json({ success: false, error: 'productId is required' });
    }
    if (quantity < 1) {
        return res.status(400).json({ success: false, error: 'quantity must be >= 1' });
    }

    try {
        // Check product exists and is in stock
        const product = db.prepare('SELECT * FROM products WHERE id = ?').get(productId);
        if (!product) {
            return res.status(404).json({ success: false, error: 'Product not found' });
        }
        if (!product.in_stock) {
            return res.status(400).json({ success: false, error: 'Product is out of stock' });
        }

        // Check if already in cart
        const existing = db.prepare('SELECT * FROM cart_items WHERE product_id = ?').get(productId);

        if (existing) {
            db.prepare('UPDATE cart_items SET quantity = quantity + ? WHERE product_id = ?')
                .run(quantity, productId);
        } else {
            db.prepare('INSERT INTO cart_items (product_id, quantity) VALUES (?, ?)')
                .run(productId, quantity);
        }

        const items = getCartWithProducts();
        const formatted = items.map(i => ({
            ...i,
            inStock: i.in_stock === 1,
            subtotal: parseFloat((i.price * i.quantity).toFixed(2)),
        }));
        res.status(201).json({ success: true, data: formatted });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// PUT /api/cart/:productId — update quantity
router.put('/:productId', (req, res) => {
    const { quantity } = req.body;
    const productId = parseInt(req.params.productId);

    if (typeof quantity !== 'number' || quantity < 0) {
        return res.status(400).json({ success: false, error: 'quantity must be a non-negative number' });
    }

    try {
        if (quantity === 0) {
            db.prepare('DELETE FROM cart_items WHERE product_id = ?').run(productId);
        } else {
            const result = db.prepare('UPDATE cart_items SET quantity = ? WHERE product_id = ?')
                .run(quantity, productId);
            if (result.changes === 0) {
                return res.status(404).json({ success: false, error: 'Item not in cart' });
            }
        }

        const items = getCartWithProducts();
        const formatted = items.map(i => ({
            ...i,
            inStock: i.in_stock === 1,
            subtotal: parseFloat((i.price * i.quantity).toFixed(2)),
        }));
        res.json({ success: true, data: formatted });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// DELETE /api/cart/:productId — remove single item
router.delete('/:productId', (req, res) => {
    try {
        const result = db.prepare('DELETE FROM cart_items WHERE product_id = ?')
            .run(req.params.productId);
        if (result.changes === 0) {
            return res.status(404).json({ success: false, error: 'Item not in cart' });
        }
        res.json({ success: true, message: 'Item removed from cart' });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// DELETE /api/cart — clear entire cart
router.delete('/', (req, res) => {
    try {
        db.prepare('DELETE FROM cart_items').run();
        res.json({ success: true, message: 'Cart cleared' });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
