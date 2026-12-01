
import amqp from "amqplib";

let channel;

export const QUEUE =
  "order_events";


export const connectRabbitMQ =
  async () => {
    try {
      const connection =
        await amqp.connect(
          process.env.RABBITMQ_URL
        );

      channel =
        await connection.createChannel();

      await channel.assertQueue(
        QUEUE,
        {
          durable: true
        }
      );

      console.log(
        "Restaurant Service connected to RabbitMQ"
      );

    } catch (error) {
      console.error(
        "RabbitMQ connection failed:",
        error.message
      );

      process.exit(1);
    }
  };


export const getChannel =
  () => channel;


