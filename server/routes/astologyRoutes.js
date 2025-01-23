import express from "express";
import {
  updateAllSigns,
  getAllSigns,
  updateSign,
} from "../controllers/astrologyController.js";

const router = express.Router();

router.put("/zodiac-signs", (req, res) => updateAllSigns(req, res));
router.get("/zodiac-signs", (req, res) => getAllSigns(req, res));
router.put("/zodiac-signs/:id", (req, res) => updateSign(req, res));

export default router;
