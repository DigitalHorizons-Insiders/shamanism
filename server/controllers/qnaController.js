import { logger } from "../middleware/loggerMiddleware.js";
import {
  createQna_S,
  getQnas_S,
  updateQna_S,
  deleteQna_S,
} from "../services/qnaService.js";

export async function createQna(req, res) {
  logger.info("Request for create QnA: ", req.body);

  try {
    const qnaId = await createQna_S(req.body);
    res.status(201).json({
      success: true,
      message: "Qna created successfully",
      qnaId,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function getQna(req, res) {
  try {
    const qnas = await getQnas_S(req.body);
    res.status(200).json({
      success: true,
      data: qnas,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function updateQna(req, res) {
  try {
    const { id } = req.params;
    const { answer } = req.body;
    const updatedQna = await updateQna_S(id, answer);

    res.status(200).json({
      success: true,
      data: updatedQna,
    });
  } catch (error) {
    const status =
      error.name === "ValidationError"
        ? 400
        : error.name === "NotFoundError"
        ? 404
        : 500;

    res.status(status).json({
      success: false,
      message: error.message,
    });
  }
}

export async function deleteQna(req, res) {
  try {
    const { id } = req.params;
    const deletedQna = await deleteQna_S(id);

    res.status(200).json({
      success: true,
      data: deletedQna,
      message: "Sucessfully deleted",
    });
  } catch (error) {
    const status =
      error.name === "ValidationError"
        ? 400
        : error.name === "NotFoundError"
        ? 404
        : 500;

    res.status(status).json({
      success: false,
      message: error.message,
    });
  }
}
