import { logger } from "../middleware/loggerMiddleware.js";
import {
  createQna_S,
  getQnas_S,
  updateQna_S,
  deleteQna_S,
} from "../services/qnaService.js";

/**
 * Controller function to create a new QnA
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export async function createQna(req, res) {
  logger.info("Controller: Request to create QnA", { body: req.body });
  
  try {
    const qnaId = await createQna_S(req.body);
    res.status(201).json({
      success: true,
      message: "Qna created successfully",
      qnaId,
    });
  } catch (error) {
    logger.error("Controller: Error creating QnA", { error: error.message });
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

/**
 * Controller function to get QnAs with pagination
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export async function getQna(req, res) {
  logger.info("Controller: Request to get QnAs", { body: req.body });
  
  try {
    const result = await getQnas_S(req.body);
    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination
    });
  } catch (error) {
    logger.error("Controller: Error getting QnAs", { error: error.message });
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

/**
 * Controller function to update a QnA
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export async function updateQna(req, res) {
  const { id } = req.params;
  const { answer } = req.body;
  
  logger.info("Controller: Request to update QnA", { id, body: req.body });
  
  try {
    const updatedQna = await updateQna_S(id, answer);
    
    res.status(200).json({
      success: true,
      data: updatedQna,
    });
  } catch (error) {
    logger.error("Controller: Error updating QnA", { id, error: error.message });
    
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

/**
 * Controller function to delete a QnA
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export async function deleteQna(req, res) {
  const { id } = req.params;
  
  logger.info("Controller: Request to delete QnA", { id });
  
  try {
    const deletedQna = await deleteQna_S(id);
    
    res.status(200).json({
      success: true,
      data: deletedQna,
      message: "Successfully deleted",
    });
  } catch (error) {
    logger.error("Controller: Error deleting QnA", { id, error: error.message });
    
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