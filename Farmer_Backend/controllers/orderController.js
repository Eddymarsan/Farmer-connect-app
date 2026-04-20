const db = require('../db');

const placeOrder = (req, res) => {
  const { product_id, quantity, buyer_id } = req.body;
  const query = 'INSERT INTO orders (product_id, quantity, buyer_id) VALUES (?, ?, ?)';
  db.query(query, [product_id, quantity, buyer_id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Order placed successfully' });
  });
};

const getOrders = (req, res) => {
  const query = 'SELECT * FROM orders WHERE buyer_id = ?';
  db.query(query, [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

module.exports = { placeOrder, getOrders };