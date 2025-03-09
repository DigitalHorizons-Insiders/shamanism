import express from "express";
import {
  updateAllSigns,
  getAllSigns,
  updateSign,
} from "../controllers/astrologyController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.put("/zodiac-signs", authenticateToken, (req, res) => updateAllSigns(req, res));
router.get("/zodiac-signs", (req, res) => getAllSigns(req, res));
router.put("/zodiac-signs/:id", authenticateToken, (req, res) => updateSign(req, res));

export default router;
