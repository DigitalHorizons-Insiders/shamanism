import { validMonths } from "../models/qnaModels.js";
import {
  findAllRetreat_Repo,
  findByIdRetreat_Repo,
  createRetreat_Repo,
  deleteRetreat_Repo,
  findByMonthAndYear_Repo,
  findPreviousRetreats_Repo,
  updateRetreat_Repo,
  retrieveRetreatsWithFallback
} from "../repositories/retreatsRepository.js";

export async function createRetreat_S(retreatData) {
  if (!validMonths.includes(retreatData.createdForMonth)) {
    throw new Error(
      "Invalid month format. Please use full month name (e.g., January)"
    );
  }

  const currentYear = new Date().getFullYear();
  if (
    retreatData.createdForYear < 2000 ||
    retreatData.createdForYear > currentYear + 5
  ) {
    throw new Error(
      "Invalid year. Year must be between 2000 and 5 years from now"
    );
  }

  return await createRetreat_Repo(retreatData);
}

export async function getPreviousRetreats_S() {
  return await findPreviousRetreats_Repo();
}

export async function getRetreatsByMonthAndYear_S(month, year) {
  if (!validMonths.includes(month)) {
    throw new Error(
      "Invalid month format. Please use full month name (e.g., January)"
    );
  }

  const yearNum = parseInt(year);
  if (
    isNaN(yearNum) ||
    yearNum < 2000 ||
    yearNum > new Date().getFullYear() + 5
  ) {
    throw new Error("Invalid year format or range");
  }

  return await findByMonthAndYear_Repo(month, yearNum);
}

export async function fetchRetreatDataForPeriod(month, year) {
  const validMonths = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  if (!validMonths.includes(month)) {
    throw new Error(
      "Invalid month format. Please use full month name (e.g., January)"
    );
  }
  
  const yearNum = parseInt(year);
  if (
    isNaN(yearNum) ||
    yearNum < 2000 ||
    yearNum > new Date().getFullYear() + 5
  ) {
    throw new Error("Invalid year format or range");
  }
  
  const retreatResult = await retrieveRetreatsWithFallback(month, yearNum);
  
  return retreatResult;
}


export async function updateRetreat_S(id, retreatData) {
  const retreat = await updateRetreat_Repo(id, retreatData);
  if (!retreat) {
    throw new Error("Retreat not found");
  }
  return retreat;
}

export async function deleteRetreat_S(id) {
  const retreat = await deleteRetreat_Repo(id);
  if (!retreat) {
    throw new Error("Retreat not found");
  }
  return retreat;
}
