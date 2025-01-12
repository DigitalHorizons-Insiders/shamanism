import { retreatService } from '../services/retreatsService.js';

class RetreatController {
  async getAllRetreats(req, res) {
    try {
      const retreats = await retreatService.getAllRetreats();
      res.status(200).json({
        success: true,
        data: retreats
    });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createRetreat(req, res) {
    try {
      const retreat = await retreatService.createRetreat(req.body);
      res.status(201).json({
        success: true,
        data: retreat
    });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getPreviousRetreats(req, res){
    try {
      const retreats = await retreatService.getPreviousRetreats(req.body);
      res.status(201).json({
        success: true,
        data: retreats
    });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getRetreatsByMonthAndYear(req, res) {
    try {
      const { month, year } = req.query;
      
      if (!month || !year) {
        return res.status(400).json({ error: 'Month and year are required query parameters' });
      }

      const retreats = await retreatService.getRetreatsByMonthAndYear(month, year);
      res.status(200).json({
        success: true,
        data: retreats
    });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async updateRetreat(req, res) {
    try {
      const retreat = await retreatService.updateRetreat(req.params.id, req.body);
      res.status(200).json({
        success: true,
        data: retreat
    });
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async deleteRetreat(req, res) {
    try {
      await retreatService.deleteRetreat(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }
}

export const retreatController = new RetreatController();