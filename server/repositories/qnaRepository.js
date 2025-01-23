import { logger } from "../middleware/loggerMiddleware.js";
import Qna from "../models/qnaModels.js";

export async function createQna_Repo(qnaData) {
  const qna = new Qna(qnaData);
  const newQna = await qna.save();
  logger.info("Created qna with: ", qnaData);
  return newQna;
}

export async function findQna_Repo(isAnswered, month, year) {
  if (!month && !year) {
    return await Qna.find({ isAnswered }).sort({ createdAt: -1 }).limit(10);
  }
  return await Qna.find({
    isAnswered: isAnswered,
    month,
    year,
  }).sort({ createdAt: -1 });
}

export async function updateQna_Repo(id, updateFields) {
  return await Qna.findByIdAndUpdate(id, { $set: updateFields }, { new: true });
}

export async function deleteQna_Repo(id) {
  return await Qna.deleteOne({ _id: id });
}
