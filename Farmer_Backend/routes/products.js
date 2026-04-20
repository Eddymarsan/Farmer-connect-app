const express = require('express');
const { addProduct, getProducts } = require('../controllers/productController');
const { authenticate } = require('../middleware/auth');
const router = express.Router();

router.post('/', authenticate, addProduct);
router.get('/', getProducts);

module.exports = router;