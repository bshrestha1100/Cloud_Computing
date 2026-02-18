const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

// Initialize DB (runs migrations + seed on first start)
require('./db');

const productsRouter = require('./routes/products');
const cartRouter = require('./routes/cart');
const ordersRouter = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 5000;

// ===== MIDDLEWARE =====
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type'],
}));

app.use(express.json());
app.use(morgan('dev'));

// ===== ROUTES =====
app.use('/api/products', productsRouter);
app.use('/api/cart', cartRouter);
app.use('/api/orders', ordersRouter);

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'FreshMart API',
        timestamp: new Date().toISOString(),
        version: '1.0.0',
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ success: false, error: `Route ${req.method} ${req.path} not found` });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('❌ Unhandled error:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
});

// ===== START =====
app.listen(PORT, () => {
    console.log(`\n🚀 FreshMart API running at http://localhost:${PORT}`);
    console.log(`📦 Endpoints:`);
    console.log(`   GET  /api/health`);
    console.log(`   GET  /api/products`);
    console.log(`   GET  /api/products/:id`);
    console.log(`   GET  /api/cart`);
    console.log(`   POST /api/cart`);
    console.log(`   PUT  /api/cart/:productId`);
    console.log(`   DELETE /api/cart/:productId`);
    console.log(`   DELETE /api/cart`);
    console.log(`   POST /api/orders`);
    console.log(`   GET  /api/orders`);
    console.log(`   GET  /api/orders/:id\n`);
});

module.exports = app;
