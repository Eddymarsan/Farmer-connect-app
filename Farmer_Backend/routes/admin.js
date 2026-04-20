const express = require('express');
const { getUsers, getProducts, getOrders } = require('../controllers/adminController');
const { authenticate, isAdmin } = require('../middleware/auth');
const router = express.Router();

router.get('/users', authenticate, isAdmin, getUsers);
router.get('/products', authenticate, isAdmin, getProducts);
router.get('/orders', authenticate, isAdmin, getOrders);

module.exports = router;