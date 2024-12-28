import express from "express";
import {
  add_Subscriber,
  get_Subscribers,
} from "../controllers/subscriberController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/add_subscriber", add_Subscriber);

router.get("/get_subscribers", authenticateToken, get_Subscribers);

export default router;
