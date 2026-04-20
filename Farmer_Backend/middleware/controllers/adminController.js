const db = require('../db');

exports.getUsers = (req, res) => {
  db.query("SELECT id,name,email,role FROM users", (err, results) => err ? res.status(500).json(err) : res.json(results));
};

exports.getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, results) => err ? res.status(500).json(err) : res.json(results));
};

exports.getOrders = (req, res) => {
  db.query("SELECT * FROM orders", (err, results) => err ? res.status(500).json(err) : res.json(results));
};