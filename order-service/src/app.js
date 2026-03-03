const express = require('express');
const mongoose = require('mongoose');
const orderRoutes = require('./routes/orderRoutes');
const { connectProducer, getKafkaStatus } = require('./kafka/producer');

const app = express();
app.use(express.json());

let isMongoConnected = false;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    isMongoConnected = true;
    console.log("Mongo connected");
  });

mongoose.connection.on('disconnected', () => {
  isMongoConnected = false;
});

connectProducer();

require('./workers/outboxWorker');

app.use(orderRoutes);

app.get('/health/live', (req, res) => {
  res.json({ status: "alive" });
});

app.get('/health/ready', (req, res) => {
  if (!isMongoConnected || !getKafkaStatus()) {
    return res.status(503).json({ status: "not ready" });
  }
  res.json({ status: "ready" });
});

app.listen(3000, () => {
  console.log("Order Service running on port 3000");
});