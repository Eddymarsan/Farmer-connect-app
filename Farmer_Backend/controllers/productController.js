const db = require('../db');

const addProduct = (req, res) => {
  const { name, description, price, quantity, farmer_id } = req.body;
  const query = 'INSERT INTO products (name, description, price, quantity, farmer_id) VALUES (?, ?, ?, ?, ?)';
  db.query(query, [name, description, price, quantity, farmer_id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Product added successfully' });
  });
};

const getProducts = (req, res) => {
  const query = 'SELECT * FROM products';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

module.exports = { addProduct, getProducts };