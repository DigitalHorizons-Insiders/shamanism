import Qna from "../models/qnaModels.js";
export class QnaRepository {
    constructor() {
        this.model = Qna;
    }

    async create(qnaData) {
        const qna = new this.model(qnaData);
        return await qna.save();
    }

    async findQna(isAnswered, date) {
        const parsedDate = new Date(date);
    
        return await this.model.find({
            isAnswered: isAnswered,
            createdAt: { $gt: parsedDate } 
        }).sort({ createdAt: -1 }); 
    }
    

    async update(id, updateFields) {
        return await this.model.findByIdAndUpdate(
            id,
            { $set: updateFields },
            { new: true }
        );
    } 

    async delete(id) {
        return await this.model.deleteOne({ _id: id });
    }
    
}