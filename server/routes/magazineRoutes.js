import express from "express";
import {
  createMagazine,
  getMagazines,
  sortMagazines,
  getMagazinesById,
  getAllMagazinesController,
  updateEmailContent
} from "../controllers/magazineController.js";
import { getLatestMagazine } from "../services/magazineService.js";
import { authenticateToken } from "../middleware/authMiddleware.js";
import Magazine from "../models/magazinesModels.js";

const router = express.Router();

router.post("/create", authenticateToken, createMagazine);
router.get("/all", getAllMagazinesController);
router.get("/get_magazine/:filename", getMagazines);
router.get("/get_magazine/:id", getMagazinesById);
router.get("/latest", getLatestMagazine);
router.get("/sort", sortMagazines);
<<<<<<< HEAD
router.put("/:magazineId", async (req, res) => {
  try {
    const magazineId = req.params.magazineId;
    const magazine = await Magazine.findByIdAndUpdate(
      magazineId,
      {
        emailHtmlContent: req.body,
      },
      {
        new: true,
      }
    );
    res.json(magazine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
=======
router.patch(
  '/updatemagazine/:magazineId',
  updateEmailContent
);
>>>>>>> origin/ujj

export default router;
