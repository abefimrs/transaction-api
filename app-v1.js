const express = require('express');
const app = express();

// Middleware — parse JSON body
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to my Express API' });
});

app.get('/transactions', (req, res) => {
  const transactions = [
    { id: 1, amount: 500, currency: 'USD', status: 'success' },
    { id: 2, amount: 200, currency: 'BDT', status: 'pending' },
    { id: 3, amount: 750, currency: 'USD', status: 'success' }
  ];
  res.json(transactions);
});

app.post('/transactions', (req, res) => {
  const { amount, currency, status } = req.body;
  const newTransaction = {
    id: 4,
    amount,
    currency,
    status
  };
  res.status(201).json(newTransaction);
});

app.listen(3000, () => {
  console.log('Express API running at http://localhost:3000');
});
