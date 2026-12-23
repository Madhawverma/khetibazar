require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');

connectDB();

const authRoutes = require('./src/routes/authRoutes');
const postRoutes = require('./src/routes/postRoutes');
const marketRoutes = require('./src/routes/marketRoutes');
const profileRoutes = require('./src/routes/profileRoutes');
const notificationRoutes = require('./src/routes/notificationRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'kheti-backend', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/notifications', notificationRoutes);

app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`KhetiBazar backend running on http://localhost:${PORT}`);
  const selfUrl = process.env.RENDER_EXTERNAL_URL || 'https://khetibazar.onrender.com';
  if (process.env.RENDER || process.env.NODE_ENV === 'production') {
    setInterval(() => {
      fetch(`${selfUrl}/api/market/categories`).catch(() => {});
    }, 14 * 60 * 1000);
  }
});
