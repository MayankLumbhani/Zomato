import { getChannel, QUEUE } from "./connection.js";

const publishOrderEvent = (event) => {
  const channel = getChannel();

  if (!channel) {
    throw new Error(
      "RabbitMQ channel is not ready"
    );
  }

  channel.sendToQueue(
    QUEUE,
    Buffer.from(
      JSON.stringify(event)
    ),
    {
      persistent: true
    }
  );

  console.log(
    "RabbitMQ event published:",
    event.type
  );
};

export default publishOrderEvent;