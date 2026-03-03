const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');
const Order = require('../models/Order');
const Outbox = require('../models/Outbox');

exports.createOrder = async (req, res) => {
  const { userId, items } = req.body;

  const order = await Order.create({ userId, items });
  res.status(201).json(order);
};

exports.payOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId).session(session);

    if (!order) {
      await session.abortTransaction();
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.status === 'PAID') {
      await session.abortTransaction();
      return res.json({ message: "Already paid" });
    }

    order.status = 'PAID';
    order.paymentTransactionId = uuidv4();

    await order.save({ session });

    await Outbox.create([{
      eventType: "ORDER_PAID",
      payload: { orderId: order._id.toString() }
    }], { session });

    await session.commitTransaction();
    res.json({ message: "Payment successful" });

  } catch (err) {
    await session.abortTransaction();
    res.status(500).json({ error: err.message });
  } finally {
    session.endSession();
  }
};