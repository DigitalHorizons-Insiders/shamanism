import express from "express";
import Qna from "../models/qnaModels.js";
import {
  createUserInDB,
  findUserByEmail,
} from "../repositories/userRepository.js";

const router = express.Router();

const createQna = async (req) => {
  if (!req.question) {
    throw new Error(
      "Invalid request format. Should contain atleast question field"
    );
  }

  const user = await findUserByEmail(req.email);

  if (!user && req.email) {
    await createUserInDB({
      email: req.email,
    });
  }

  const qna = new Qna({
    ...(req.firstname && { firstname: req.firstname }),
    ...(req.lastname && { firstname: req.lastname }),
    question: req.question,
    ...(req.country && { country: req.country }),
    ...(req.city && { city: req.city }),
    ...(req.email && { email: req.email }),
  });
  await qna.save();
  return qna._id;
};

const getAllQnas = async () => {
  return await Qna.find({ isAnswered: true }).sort({ createdAt: -1 });
};

router.post("/", async (req, res) => {
  try {
    const qnaId = await createQna(req.body);
    res.status(201).send({
      message: "Qna created successfully",
      qnaId,
    });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const qnas = await getAllQnas();
    res.status(200).send(qnas);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

export default router;
