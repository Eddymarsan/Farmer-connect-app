const db = require('../db');

exports.placeOrder = (req, res) => {
  if (req.user.role !== 'buyer') return res.sendStatus(403);
  const { product_id, quantity } = req.body;

  db.query("SELECT * FROM products WHERE id=?", [product_id], (err, result) => {
    if (err || result.length === 0) return res.status(404).json({ error: "Product not found" });
    const product = result[0];
    const total = product.price * quantity;

    db.query(
      "INSERT INTO orders (product_id,buyer_id,quantity,total_price) VALUES (?,?,?,?)",
      [product_id, req.user.id, quantity, total],
      err => err ? res.status(500).json(err) : res.json({ message: "Order placed", total })
    );
  });
};