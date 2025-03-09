import express from "express";
import {
  addSubscriber,
  filterSubscriber,
  unsubscribeSubscriber,
} from "../controllers/subscriberController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { deleteBulkSubscribers } from "../controllers/subscriberController.js";


const router = express.Router();

router.post("/add_subscriber", addSubscriber);
router.post("/filter_subscribers", authenticateToken, filterSubscriber);
router.post("/unsubscribe", unsubscribeSubscriber);
router.post('/deleteBulkSubscribers',authenticateToken, deleteBulkSubscribers)

export default router;
