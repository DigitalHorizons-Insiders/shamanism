import express from "express";
import {
  add_Subscriber,
  get_Subscribers,
} from "../controllers/subscriberController.js";

const router = express.Router();

router.post("/add_subscriber", add_Subscriber);

router.get("/get_subscribers", get_Subscribers);

export default router;
