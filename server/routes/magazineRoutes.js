import express from "express";
import {
  createMagazine,
  getMagazines,
  sortMagazines,
  getMagazinesById,
  getAllMagazinesController,
} from "../controllers/magazineController.js";
import { getLatestMagazine } from "../services/magazineService.js";

const router = express.Router();

router.post("/upload_magazines", createMagazine);
router.get("/all", getAllMagazinesController);
router.get("/get_magazine/:filename", getMagazines);
router.get("/get_magazine/:id", getMagazinesById);
router.get("/latest", getLatestMagazine);
router.get("/sort", sortMagazines);

export default router;
