import express from "express";
import {
  createQna,
  getQna,
  updateQna,
  deleteQna,
} from "../controllers/qnaController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";


const router = express.Router();

router.post("/", (req, res) => createQna(req, res));
// Retrive qna from isAnsweredField and month/year
router.post("/search", (req, res) => getQna(req, res));
router.put("/updateqna/:id", authenticateToken, (req, res) => updateQna(req, res));
router.delete("/deleteqna/:id", authenticateToken, (req, res) => deleteQna(req, res));

export default router;
