const mongoose = require('mongoose');
const runConsumer = require('./kafka/consumer');

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Notification Mongo connected");
    runConsumer();
  });