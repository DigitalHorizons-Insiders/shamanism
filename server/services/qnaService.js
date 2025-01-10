import {findUserByEmail, createUserInDB} from "../repositories/userRepository.js";
export class QnaService {
    constructor(qnaRepository, userRepository) {
        this.qnaRepository = qnaRepository;
        this.userRepository = userRepository;
    }

    async createQna(qnaData) {
        if (!qnaData.question) {
            throw new Error("Invalid request format. Should contain at least question field");
        }

        if (qnaData.email) {
            const user = await findUserByEmail(qnaData.email);
            if (!user) {
                await createUserInDB({ email: qnaData.email });
            }
        }

        const qnaFields = {
            ...(qnaData.firstname && { firstname: qnaData.firstname }),
            ...(qnaData.lastname && { lastname: qnaData.lastname }),
            question: qnaData.question,
            ...(qnaData.country && { country: qnaData.country }),
            ...(qnaData.city && { city: qnaData.city }),
            ...(qnaData.email && { email: qnaData.email }),
        };
        console.log("done")
        const qna = await this.qnaRepository.create(qnaFields);
        return qna._id;
    }

    async getQnas(isAnswered, date) {
        return await this.qnaRepository.findQna(isAnswered, date);
    }


    async updateQna(id, answer) {
        if (!answer || typeof answer !== 'string') {
            throw new ValidationError('Answer is required and must be a string');
        }

        const updatedQna = await this.qnaRepository.update(id, {
            answer,
            isAnswered: true
        });

        if (!updatedQna) {
            throw new NotFoundError('QnA not found');
        }

        return updatedQna;
    }

    async deleteQna(id) {

        const deletedQna = await this.qnaRepository.delete(id);

        if (!deletedQna) {
            throw new NotFoundError('QnA not found');
        }

        return deletedQna;
    }
}