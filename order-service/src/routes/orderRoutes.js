const express = require('express');
const { createOrder, payOrder } = require('../controllers/orderController');

const router = express.Router();

router.post('/orders', createOrder);
router.post('/orders/:orderId/pay', payOrder);

module.exports = router;