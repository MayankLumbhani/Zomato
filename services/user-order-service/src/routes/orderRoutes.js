import express from "express";

import auth from "../middleware/auth.js";

import { createOrder, getOrders, getOrderById, cancelOrder } from "../controllers/orderController.js";

const router =
  express.Router();

router.use(auth);

router.post("/", createOrder);

router.get("/",getOrders);

router.get("/:id", getOrderById);

router.patch("/:id/cancel", cancelOrder);

export default router;