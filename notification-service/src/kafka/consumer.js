const { Kafka } = require('kafkajs');
const Processed = require('../models/Processed');

const kafka = new Kafka({
  clientId: 'notification-service',
  brokers: [process.env.KAFKA_BROKER]
});

const consumer = kafka.consumer({ groupId: 'notification-group' });

const run = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: 'order_paid' });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const parsed = JSON.parse(message.value.toString());
      const orderId = parsed.data.orderId;

      try {
        await Processed.create({ orderId });
        console.log(`Email sent for order ${orderId}`);
      } catch (err) {
        if (err.code === 11000) {
          console.log("Duplicate event skipped");
        } else {
          throw err;
        }
      }
    }
  });
};

module.exports = run;