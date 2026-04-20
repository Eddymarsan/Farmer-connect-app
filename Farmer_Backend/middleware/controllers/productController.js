const db = require('../db');

exports.addProduct = (req, res) => {
  if (req.user.role !== 'farmer') return res.sendStatus(403);
  const { name, price, quantity } = req.body;

  db.query(
    "INSERT INTO products (user_id,name,price,quantity) VALUES (?,?,?,?)",
    [req.user.id, name, price, quantity],
    err => err ? res.status(500).json(err) : res.json({ message: "Product added" })
  );
};

exports.getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, results) => err ? res.status(500).json(err) : res.json(results));
};