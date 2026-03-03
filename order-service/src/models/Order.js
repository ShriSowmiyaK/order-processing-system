const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: String,
  items: [{
    productId: String,
    quantity: Number,
    price: Number
  }],
  status: {
    type: String,
    enum: ['PENDING', 'PAID'],
    default: 'PENDING'
  },
  paymentTransactionId: {
    type: String,
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);