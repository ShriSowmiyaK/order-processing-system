const mongoose = require('mongoose');

const processedSchema = new mongoose.Schema({
  orderId: {
    type: String,
    unique: true
  }
});

module.exports = mongoose.model('Processed', processedSchema);