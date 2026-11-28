const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db'); // استدعاء ملف قاعدة البيانات

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"]
}));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'ContextVault API is running!' });
});

// رابط لاختبار الاتصال بقاعدة البيانات
app.get('/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ connected: true, time: result.rows[0].now });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ connected: false, error: err.message });
  }
});
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);
const entriesRoutes = require('./routes/entries');
app.use('/api/entries', entriesRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
module.exports = app;