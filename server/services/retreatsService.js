import { retreatRepository } from '../repositories/retreatsRepository.js';

class RetreatService {
  async getAllRetreats() {
    return await retreatRepository.findAll();
  }

  async createRetreat(retreatData) {
    const validMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 
                        'August', 'September', 'October', 'November', 'December'];
    
    if (!validMonths.includes(retreatData.createdForMonth)) {
      throw new Error('Invalid month format. Please use full month name (e.g., January)');
    }

    const currentYear = new Date().getFullYear();
    if (retreatData.createdForYear < 2000 || retreatData.createdForYear > currentYear + 5) {
      throw new Error('Invalid year. Year must be between 2000 and 5 years from now');
    }

    return await retreatRepository.create(retreatData);
  }

  async getPreviousRetreats(){
    return await retreatRepository.findPreviousRetreats();
  }

  async getRetreatsByMonthAndYear(month, year) {
    const validMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 
                        'August', 'September', 'October', 'November', 'December'];
    
    if (!validMonths.includes(month)) {
      throw new Error('Invalid month format. Please use full month name (e.g., January)');
    }

    const yearNum = parseInt(year);
    if (isNaN(yearNum) || yearNum < 2000 || yearNum > new Date().getFullYear() + 5) {
      throw new Error('Invalid year format or range');
    }

    return await retreatRepository.findByMonthAndYear(month, yearNum);
  }

  async updateRetreat(id, retreatData) {
    const retreat = await retreatRepository.update(id, retreatData);
    if (!retreat) {
      throw new Error('Retreat not found');
    }
    return retreat;
  }

  async deleteRetreat(id) {
    const retreat = await retreatRepository.delete(id);
    if (!retreat) {
      throw new Error('Retreat not found');
    }
    return retreat;
  }
}

export const retreatService = new RetreatService();