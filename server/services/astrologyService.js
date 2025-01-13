import { logger } from "../middleware/loggerMiddleware.js";
import {
  deleteAll_Repo,
  createMany_Repo,
  findAll_Repo,
} from "../repositories/astrologyRepository.js";

export async function updateAllSigns_S(zodiacData) {
  await this.repository.deleteAll();
  return await createMany_Repo(zodiacData);
}

export async function getAllSigns_S() {
  logger.info("Request for get all signs");
  return await findAll_Repo();
}
