import express from "express";
import {
  createQna,
  getQna,
  updateQna,
  deleteQna,
} from "../controllers/qnaController.js";

const router = express.Router();

router.post("/", (req, res) => createQna(req, res));
// Retrive qna from isAnsweredField and month/year
router.post("/search", (req, res) => getQna(req, res));
router.put("/updateqna/:id", (req, res) => updateQna(req, res));
router.delete("/deleteqna/:id", (req, res) => deleteQna(req, res));

export default router;
