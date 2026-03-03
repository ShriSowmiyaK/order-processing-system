const Outbox = require('../models/Outbox');
const { publishEvent } = require('../kafka/producer');

const processOutbox = async () => {
  const events = await Outbox.find({ status: 'PENDING' }).limit(10);

  for (const event of events) {
    try {
      await publishEvent(event.eventType, event.payload);
      event.status = 'SENT';
      await event.save();
      console.log("Event published:", event._id);
    } catch (err) {
      console.error("Kafka failed. Will retry.");
    }
  }
};

setInterval(processOutbox, 5000);