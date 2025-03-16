import express from "express";
import {
  createMagazine,
  getMagazines,
  sortMagazines,
  getMagazinesById,
  getAllMagazinesController,
  updateEmailContent,
} from "../controllers/magazineController.js";
import { getLatestMagazine } from "../services/magazineService.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", authenticateToken, createMagazine);
router.get("/all", getAllMagazinesController);
router.get("/get_magazine/:filename", getMagazines);
router.get("/get_magazine/:id", getMagazinesById);
router.get("/latest", getLatestMagazine);
router.get("/sort", sortMagazines);
router.patch(
  "/updatemagazine/:magazineId",
  authenticateToken,
  updateEmailContent
);

export default router;
