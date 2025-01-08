export class ZodiacSignRepository {
    constructor(model) {
        this.model = model;
    }

    async deleteAll() {
        return await this.model.deleteMany({});
    }

    async createMany(zodiacData) {
        return await this.model.insertMany(zodiacData);
    }

    async findAll() {
        return await this.model.find();
    }
}