const express = require('express');
const db = require('./db');
const app = express();

app.use(express.json());

// GET all transactions from database
app.get('/transactions', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM transactions');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single transaction
app.get('/transactions/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM transactions WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new transaction
app.post('/transactions', async (req, res) => {
  try {
    const { amount, currency, status } = req.body;
    // res.contentType(amount[0]);
    const [result] = await db.query(
      'INSERT INTO transactions (amount, currency, status) VALUES (?, ?, ?)',
      [amount, currency, status]
    );
    res.status(201).json({
      id: result.insertId,
      amount, currency, status
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET summary — total and counts
app.get('/summary', async (req, res) => {
  try {
    const [summary] = await db.query(`
      SELECT 
        COUNT(*) as total_transactions,
        SUM(amount) as total_amount,
        SUM(CASE WHEN status = 'success' THEN 1 ELSE 0 END) as successful,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failed
      FROM transactions
    `);
    res.json(summary[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => console.log('Running on port 3000'));