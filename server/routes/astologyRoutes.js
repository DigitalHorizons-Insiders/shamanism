import express from "express";
import { ZodiacSignController } from "../controllers/astrologyController.js";

const router = express.Router();
const zodiacSignController = new ZodiacSignController();

router.put("/zodiac-signs", (req, res) => zodiacSignController.updateAllSigns(req, res));

router.get("/zodiac-signs", (req, res) => zodiacSignController.getAllSigns(req, res));

export default router;
