import {
  createQna_Repo,
  findQna_Repo,
  updateQna_Repo,
  deleteQna_Repo
} from "../repositories/qnaRepository.js";
import { logger } from "../middleware/loggerMiddleware.js";

/**
 * Service function to create a new QnA
 * @param {Object} qnaData - Data for creating a new QnA
 * @returns {Promise<Object>} - Created QnA ID
 */
export async function createQna_S(qnaData) {
  logger.info("Service: Creating QnA with data", { data: qnaData });
  const newQna = await createQna_Repo(qnaData);
  return newQna._id;
}

/**
 * Service function to get QnAs with pagination
 * @param {Object} searchParams - Search parameters including isAnswered, month, year, page, limit
 * @returns {Promise<Object>} - QnA data with pagination
 */
export async function getQnas_S(searchParams) {
  const { isAnswered, month, year, page = 1, limit = 10 } = searchParams;
  logger.info("Service: Getting QnAs with params", { isAnswered, month, year, page, limit });
  return await findQna_Repo(isAnswered, month, year, page, limit);
}

/**
 * Service function to update a QnA with an answer
 * @param {string} id - QnA ID to update
 * @param {string} answer - Answer text to add
 * @returns {Promise<Object>} - Updated QnA
 */
export async function updateQna_S(id, answer) {
  logger.info("Service: Updating QnA with id", { id });
  return await updateQna_Repo(id, { 
    answer,
    isAnswered: true 
  });
}

/**
 * Service function to delete a QnA
 * @param {string} id - QnA ID to delete
 * @returns {Promise<Object>} - Deletion result
 */
export async function deleteQna_S(id) {
  logger.info("Service: Deleting QnA with id", { id });
  return await deleteQna_Repo(id);
}