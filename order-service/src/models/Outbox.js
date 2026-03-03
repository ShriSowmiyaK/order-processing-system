const mongoose = require('mongoose');

const outboxSchema = new mongoose.Schema({
  eventType: String,
  payload: Object,
  status: {
    type: String,
    enum: ['PENDING', 'SENT'],
    default: 'PENDING'
  }
}, { timestamps: true });

module.exports = mongoose.model('Outbox', outboxSchema);