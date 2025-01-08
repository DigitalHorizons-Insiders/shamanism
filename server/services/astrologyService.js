import { ZodiacSignRepository } from "../repositories/astrologyRepository.js";
import model  from '../models/astrologyModels.js';
export class ZodiacSignService {
    constructor() {
        this.repository = new ZodiacSignRepository(model);
    }

    async updateAllSigns(zodiacData) {
        await this.repository.deleteAll();
        return await this.repository.createMany(zodiacData);
    }

    async getAllSigns() {
        return await this.repository.findAll();
    }
}
