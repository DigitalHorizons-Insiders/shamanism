import {
  createRetreat_S,
  getPreviousRetreats_S,
  getRetreatsByMonthAndYear_S,
  updateRetreat_S,
  deleteRetreat_S,
  fetchRetreatDataForPeriod
} from "../services/retreatsService.js";

import { findAllRetreat_Repo } from "../repositories/retreatsRepository.js";

export async function getAllRetreats(req, res) {
  try {
    const retreats = await findAllRetreat_Repo();
    res.status(200).json({
      success: true,
      data: retreats,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function createRetreat(req, res) {
  try {
    const retreat = await createRetreat_S(req.body);
    res.status(201).json({
      success: true,
      data: retreat,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function getPreviousRetreats(req, res) {
  try {
    const retreats = await getPreviousRetreats_S(req.body);
    res.status(201).json({
      success: true,
      data: retreats,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function getRetreatsByMonthAndYear(req, res) {
  try {
    const { month, year } = req.query;

    if (!month || !year) {
      return res
        .status(400)
        .json({ error: "Month and year are required query parameters" });
    }

    const retreats = await getRetreatsByMonthAndYear_S(month, year);
    res.status(200).json({
      success: true,
      data: retreats,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function getNewRetreats(req, res) {
  try {
    const { month, year } = req.query;
    
    if (!month || !year) {
      return res
        .status(400)
        .json({ error: "Month and year are required query parameters" });
    }
    
    const retreatsData = await fetchRetreatDataForPeriod(month, year);
    
    res.status(200).json({
      success: true,
      data: retreatsData,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function updateRetreat(req, res) {
  try {
    const retreat = await updateRetreat_S(req.params.id, req.body);
    res.status(200).json({
      success: true,
      data: retreat,
    });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
}

export async function deleteRetreat(req, res) {
  try {
    await deleteRetreat_S(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
}
