import express from "express"

import {
  createRestaurant,
  getRestaurants,
  getRestaurantById
} from "../controllers/restaurantController.js";

const router =
  express.Router();


router.post(
  "/",
  createRestaurant
);

router.get(
  "/",
  getRestaurants
);

router.get(
  "/:id",
  getRestaurantById
);


export default router;