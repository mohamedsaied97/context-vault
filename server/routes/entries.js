const express = require('express');
const pool = require('../db');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

// 1. Get all entries for the authenticated user (newest first)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM entries WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Failed to fetch entries.' });
  }
});

// 2. Add a new entry
router.post('/', authenticateToken, async (req, res) => {
  const { sentence, source, context_tag, notes } = req.body;
  try {
    // Prevent duplicate entries for the same user (case-insensitive & trimmed)
    const existing = await pool.query(
      `SELECT id FROM entries 
       WHERE user_id = $1 AND LOWER(TRIM(sentence)) = LOWER(TRIM($2))`,
      [req.user.userId, sentence]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'This sentence already exists in your vault.' });
    }

    const result = await pool.query(
      `INSERT INTO entries (user_id, sentence, source, context_tag, notes)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [req.user.userId, sentence, source, context_tag, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Failed to save entry.' });
  }
});

// 3. Toggle mastered status (Mastered / Learning)
router.patch('/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      `UPDATE entries SET is_mastered = NOT COALESCE(is_mastered, false)
       WHERE id = $1 AND user_id = $2 RETURNING *`,
      [id, req.user.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Entry not found.' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Failed to update entry.' });
  }
});

// 4. Delete an entry
router.delete('/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      'DELETE FROM entries WHERE id = $1 AND user_id = $2 RETURNING *',
      [id, req.user.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Entry not found.' });
    }
    res.json({ message: 'Entry deleted successfully.' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Failed to delete entry.' });
  }
});

module.exports = router;