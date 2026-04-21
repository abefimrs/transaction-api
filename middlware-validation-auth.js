const express = require('express');
const app = express();

app.use(express.json());

// ── MIDDLEWARE ──
// Runs on every request before hitting the route
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url} — ${new Date().toISOString()}`);
  next(); // pass to next middleware or route
};

const authCheck = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized — no token' });
  }
  next();
};

// Apply logger to ALL routes
app.use(logger);

// ── ROUTE PARAMETERS ──
const transactions = [
  { id: 1, amount: 500, currency: 'USD', status: 'success' },
  { id: 2, amount: 200, currency: 'BDT', status: 'pending' },
  { id: 3, amount: 750, currency: 'USD', status: 'success' }
];

// GET all
app.get('/transactions', (req, res) => {
  res.json(transactions);
});

// GET one by ID — dynamic route parameter
app.get('/transactions/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const transaction = transactions.find(t => t.id === id);

  if (!transaction) {
    return res.status(404).json({ error: 'Transaction not found!' });
  }

  res.json(transaction);
});

// GET with query filter — /transactions/filter?status=success
app.get('/transaction/filter', (req, res) => {
  const { status, currency } = req.query;

  let result = transactions;

  if (status) result = result.filter(t => t.status === status);
  if (currency) result = result.filter(t => t.currency === currency);

  res.json(result);
});

// Protected route — requires auth header
app.post('/transactions', authCheck, (req, res) => {
  const { amount, currency, status } = req.body;
  const newTransaction = { id: transactions.length + 1, amount, currency, status };
//   res.json(newTransaction);
  transactions.push(newTransaction);
  res.status(201).json(newTransaction);
});

app.listen(3000, () => console.log('Running on port 3000'));