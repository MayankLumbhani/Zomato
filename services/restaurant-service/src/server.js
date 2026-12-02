import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";

import { connectRabbitMQ } from "./rabbitmq/connection.js";

import startConsumer from "./rabbitmq/consumer.js";

import restaurantRoutes from "./routes/restaurantRoutes.js";

import foodRoutes from "./routes/foodRoutes.js";

const app =
  express();


app.use(cors());

app.use(express.json());


app.get("/health", (req, res) => {
  res.json({
    service: "Restaurant-service",
    ststus: "OK"
  });
});

app.use("/api/restaurants", restaurantRoutes);

app.use("/api/restaurants", foodRoutes);

const PORT = process.env.PORT || 5002;

const startServer = async () => {

  try {

    await connectDB();
    await connectRabbitMQ();
    startConsumer();

    app.listen(PORT, () => {
      console.log(`Restaurant service running on PORT ${PORT}`)
    });

  }
  catch (error) {
    console.error("Failed to start Restaurant Service:", error.message);
    process.exit(1);
  }

}

startServer();