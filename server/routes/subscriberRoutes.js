import express from "express";
import {
  add_Subscriber,
  filter_Subscribers,
  unsubscribeSubscriber,
} from "../controllers/subscriberController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/add_subscriber", add_Subscriber);
router.post("/filter_subscribers", authenticateToken, filter_Subscribers);
router.post("/unsubscribe", unsubscribeSubscriber);

export default router;
