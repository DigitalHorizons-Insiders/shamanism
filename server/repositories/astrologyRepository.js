import { logger } from "../middleware/loggerMiddleware.js";
import Astrology from "../models/astrologyModels.js";

export async function deleteAll_Repo() {
  return await Astrology.deleteMany({});
}

export async function createMany_Repo(zodiacData) {
  return await Astrology.insertMany(zodiacData);
}

export async function findAll_Repo() {
  const astrologyData = await Astrology.find({});
  if (astrologyData) {
    logger.info("Fetched astrology data with success");
    return astrologyData;
  }
}

export async function updateSign_Repo(id, zodiacData) {
  const updatedAstrology = await Astrology.findByIdAndUpdate(id, zodiacData, {
    new: true,
  });
  logger.info("Updated astrology data with _id: ", id);
}
