import { logger } from "../middleware/loggerMiddleware.js";
import {
  deleteAll_Repo,
  createMany_Repo,
  findAll_Repo,
  updateSign_Repo,
} from "../repositories/astrologyRepository.js";

export async function updateAllSigns_S(zodiacData) {
  await deleteAll_Repo();
  return await createMany_Repo(zodiacData);
}

export async function getAllSigns_S() {
  logger.info("Request for get all signs");
  return await findAll_Repo();
}

export async function updateSign_S(id, zodiacData) {
  if (id === undefined || id === null) {
    throw new Error("Id is required");
  }
  return await updateSign_Repo(id, zodiacData);
}
