const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const db = require('../db');

// POST /api/orders — place order from current cart
router.post('/', (req, res) => {
    try {
        const cartItems = db.prepare(`
      SELECT ci.product_id, ci.quantity, p.name, p.price, p.emoji, p.in_stock
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
    `).all();

        if (cartItems.length === 0) {
            return res.status(400).json({ success: false, error: 'Cart is empty' });
        }

        const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
        const orderId = uuidv4();

        // Use a transaction: create order + items + clear cart atomically
        const placeOrder = db.transaction(() => {
            db.prepare('INSERT INTO orders (id, total) VALUES (?, ?)').run(orderId, parseFloat(total.toFixed(2)));

            const insertItem = db.prepare(`
        INSERT INTO order_items (order_id, product_id, product_name, product_emoji, price, quantity)
        VALUES (?, ?, ?, ?, ?, ?)
      `);

            for (const item of cartItems) {
                insertItem.run(orderId, item.product_id, item.name, item.emoji, item.price, item.quantity);
            }

            db.prepare('DELETE FROM cart_items').run();
        });

        placeOrder();

        // Return the created order
        const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
        const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);

        res.status(201).json({
            success: true,
            data: { ...order, items },
            message: '🎉 Order placed successfully!',
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// GET /api/orders — list all orders (most recent first)
router.get('/', (req, res) => {
    try {
        const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
        const ordersWithItems = orders.map(order => ({
            ...order,
            items: db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id),
        }));
        res.json({ success: true, data: ordersWithItems, count: ordersWithItems.length });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// GET /api/orders/:id — get single order with items
router.get('/:id', (req, res) => {
    try {
        const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);
        if (!order) {
            return res.status(404).json({ success: false, error: 'Order not found' });
        }
        const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
        res.json({ success: true, data: { ...order, items } });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
