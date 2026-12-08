import "dotenv/config";

import express from "express";
import cors from "cors";

import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

app.use(cors());

// Auth Service
app.use(
  "/api/auth",
  createProxyMiddleware({
    target: process.env.USER_ORDER_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: (path) => `/api/auth${path}`,
  }),
);

// Order Service
app.use(
  "/api/orders",
  createProxyMiddleware({
    target: process.env.USER_ORDER_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: (path) => `/api/orders${path}`,
  }),
);

// Restaurant Service
app.use(
  "/api/restaurants",
  createProxyMiddleware({
    target: process.env.RESTAURANT_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: (path) => `/api/restaurants${path}`,
  }),
);

// Health Check
app.get("/health", (req, res) => {
  res.json({
    service: "api-gateway",
    status: "OK",
  });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
