import express from "express";
import {
  updateAllSigns,
  getAllSigns,
} from "../controllers/astrologyController.js";

const router = express.Router();

router.put("/zodiac-signs", (req, res) => updateAllSigns(req, res));

router.get("/zodiac-signs", (req, res) => getAllSigns(req, res));

export default router;
