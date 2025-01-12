import { Retreat } from '../models/retreats.js';

class RetreatRepository {
  async findAll() {
    return await Retreat.find();
  }

  async findById(id) {
    return await Retreat.findById(id);
  }

  async create(retreatData) {
    const retreat = new Retreat(retreatData);
    return await retreat.save();
  }

  async findByMonthAndYear(month, year) {
    return await Retreat.find({
      createdForMonth: month,
      createdForYear: year
    });
  }

  async findPreviousRetreats() {
    return await Retreat.find()
      .sort({ createdAt: -1 }) 
      .limit(10); 
  }
  

  async update(id, retreatData) {
    return await Retreat.findByIdAndUpdate(id, retreatData, { new: true });
  }

  async delete(id) {
    return await Retreat.findByIdAndDelete(id);
  }
}

export const retreatRepository = new RetreatRepository();