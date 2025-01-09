import express from "express";
import { QnaController } from "../controllers/qnaController.js";
import { QnaService } from "../services/qnaService.js";
import { QnaRepository } from "../repositories/qnaRepository.js";

const router = express.Router();

const qnaRepository = new QnaRepository();
const qnaService = new QnaService(qnaRepository);
const qnaController = new QnaController(qnaService);

router.post("/", (req, res) => qnaController.createQna(req, res));
router.get("/qna", (req, res) => qnaController.getQna(req, res));
router.put("/updateqna/:id", (req, res) => qnaController.updateQna(req, res));
router.delete("/deleteqna/:id", (req, res) => qnaController.deleteQna(req, res));

export default router;