const express = require('express');
const pool = require('../db');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

// 1. عرض كل الجمل الخاصة بالمستخدم المسجل (الأحدث أولاً)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM entries WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'مشكلة في جلب الجُمل' });
  }
});

// 2. إضافة جملة جديدة
router.post('/', authenticateToken, async (req, res) => {
  const { sentence, source, context_tag, notes } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO entries (user_id, sentence, source, context_tag, notes)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [req.user.userId, sentence, source, context_tag, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'مشكلة في حفظ الجملة' });
  }
});

// 3. تعديل حالة الجملة (اتقنها / لسه بيتعلمها)
router.patch('/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      `UPDATE entries SET is_mastered = NOT COALESCE(is_mastered, false)
      WHERE id = $1 AND user_id = $2 RETURNING *`,
      [id, req.user.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'الجملة غير موجودة' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'مشكلة في تحديث الجملة' });
  }
});

// 4. مسح جملة
router.delete('/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      'DELETE FROM entries WHERE id = $1 AND user_id = $2 RETURNING *',
      [id, req.user.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'الجملة غير موجودة' });
    }
    res.json({ message: 'تم المسح بنجاح' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'مشكلة في مسح الجملة' });
  }
});

module.exports = router;