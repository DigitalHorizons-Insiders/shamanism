import { logger } from "../middleware/loggerMiddleware.js";
import Qna from "../models/qnaModels.js";

/**
 * Repository function to create a new QnA
 * @param {Object} qnaData - Data for creating a new QnA
 * @returns {Promise<Object>} - Created QnA document
 */
export async function createQna_Repo(qnaData) {
  const qna = new Qna(qnaData);
  const newQna = await qna.save();
  logger.info("Repository: Created QnA with data", { id: newQna._id });
  return newQna;
}

/**
 * Repository function to find QnAs with pagination
 * @param {boolean} isAnswered - Filter for answered/unanswered QnAs
 * @param {string} month - Month filter (optional)
 * @param {string} year - Year filter (optional)
 * @param {number} page - Page number for pagination (default: 1)
 * @param {number} limit - Items per page (default: 10)
 * @returns {Promise<Object>} - QnA data with pagination metadata
 */
export async function findQna_Repo(isAnswered, month, year, page = 1, limit = 10) {
  try {
    // Parse pagination parameters to ensure they're numbers
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;
    
    // Build the query based on provided filters
    let query = { isAnswered };
    if (month && year) {
      query.month = month;
      query.year = year;
    }
    
    // Get total count for pagination
    const total = await Qna.countDocuments(query);
    
    // Get paginated data
    const data = await Qna.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);
    
    // Return data with pagination info
    const result = {
      data,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      }
    };
    
    logger.info("Repository: Found QnAs", { 
      count: data.length, 
      total, 
      page: pageNum,
      pages: Math.ceil(total / limitNum)
    });
    
    return result;
  } catch (error) {
    logger.error("Repository: Error finding QnAs", { error: error.message });
    throw error;
  }
}

/**
 * Repository function to update a QnA
 * @param {string} id - QnA ID to update
 * @param {Object} updateFields - Fields to update
 * @returns {Promise<Object>} - Updated QnA document
 */
export async function updateQna_Repo(id, updateFields) {
  const updated = await Qna.findByIdAndUpdate(
    id, 
    { $set: updateFields }, 
    { new: true }
  );
  
  if (!updated) {
    logger.error("Repository: QnA not found for update", { id });
    const error = new Error("QnA not found");
    error.name = "NotFoundError";
    throw error;
  }
  
  logger.info("Repository: Updated QnA", { id });
  return updated;
}

/**
 * Repository function to delete a QnA
 * @param {string} id - QnA ID to delete
 * @returns {Promise<Object>} - Deletion result
 */
export async function deleteQna_Repo(id) {
  const result = await Qna.deleteOne({ _id: id });
  
  if (result.deletedCount === 0) {
    logger.error("Repository: QnA not found for deletion", { id });
    const error = new Error("QnA not found");
    error.name = "NotFoundError";
    throw error;
  }
  
  logger.info("Repository: Deleted QnA", { id, result });
  return result;
}