const { Kafka } = require('kafkajs');

let isKafkaConnected = false;

const kafka = new Kafka({
  clientId: 'order-service',
  brokers: [process.env.KAFKA_BROKER]
});

const producer = kafka.producer();

const connectProducer = async () => {
  await producer.connect();
  isKafkaConnected = true;
};

const publishEvent = async (eventType, payload) => {
  await producer.send({
    topic: 'order_paid',
    messages: [
      {
        key: payload.orderId,
        value: JSON.stringify({
          event: eventType,
          data: payload
        })
      }
    ]
  });
};

module.exports = {
  connectProducer,
  publishEvent,
  getKafkaStatus: () => isKafkaConnected
};