// ========================================
// LuxeStore Backend Server
// Express.js + MongoDB
// ========================================

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

// ========================================
// Middleware
// ========================================

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
}));
app.use(express.json());

// ========================================
// MongoDB Connection
// ========================================

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/luxestore';

mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ MongoDB 연결 성공:', MONGODB_URI.split('@').pop() || 'localhost'))
    .catch((err) => console.error('❌ MongoDB 연결 실패:', err.message));

// ========================================
// Routes
// ========================================

const productRoutes = require('./routes/products');
const categoryRoutes = require('./routes/categories');
const seedRoutes = require('./routes/seed');

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/seed', seedRoutes);

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ========================================
// Start Server
// ========================================

app.listen(PORT, () => {
    console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
