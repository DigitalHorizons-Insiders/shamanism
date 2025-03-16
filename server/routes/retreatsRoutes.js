import express from "express";
import { authenticateToken } from "../middleware/authMiddleware.js";

import {
  getRetreatsByMonthAndYear,
  getPreviousRetreats,
  createRetreat,
  updateRetreat,
  deleteRetreat,
  getNewRetreats
} from "../controllers/retreatsController.js";

const router = express.Router();

// router.get('/', getAllRetreats);
router.get("/byMonthandYear", getRetreatsByMonthAndYear);
router.get("/previousRetreats", getPreviousRetreats);
router.get("/getNewRetreats", getNewRetreats);
router.post("/", authenticateToken, createRetreat);
router.put("/:id", authenticateToken, updateRetreat);
router.delete("/:id", authenticateToken, deleteRetreat);

export const retreatRoutes = router;
