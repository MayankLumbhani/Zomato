import express from "express"
import {
  createFood,
  getFoods
} from "../controllers/foodController.js";

const router =
  express.Router();


router.post(
  "/:restaurantId/foods",
  createFood
);

router.get(
  "/:restaurantId/foods",
  getFoods
);


export default router;