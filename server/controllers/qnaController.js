export class QnaController {
    constructor(qnaService) {
        this.qnaService = qnaService;
    }

    async createQna(req, res) {
        try {
            const qnaId = await this.qnaService.createQna(req.body);
            res.status(201).json({
                success: true,
                message: "Qna created successfully",
                qnaId
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }

    async getQna(req, res) {
        try {
            let { isAnswered, date } = req.query;
            const qnas = await this.qnaService.getQnas(isAnswered, date);
            res.status(200).json({
                success: true,
                data: qnas
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }

    async updateQna(req, res) {
        try {
            const { id } = req.params;
            const { answer } = req.body;
            const updatedQna = await this.qnaService.updateQna(id, answer);
            
            res.status(200).json({
                success: true,
                data: updatedQna
            });
        } catch (error) {
            const status = error.name === 'ValidationError' ? 400 : 
                          error.name === 'NotFoundError' ? 404 : 500;
            
            res.status(status).json({
                success: false,
                message: error.message
            });
        }
    } 

    async deleteQna(req, res) {
        try {
            const { id } = req.params;
            const deletedQna = await this.qnaService.deleteQna(id);
            
            res.status(200).json({
                success: true,
                data: deletedQna,
                message: "Sucessfully deleted"
            });
        } catch (error) {
            const status = error.name === 'ValidationError' ? 400 : 
                          error.name === 'NotFoundError' ? 404 : 500;
            
            res.status(status).json({
                success: false,
                message: error.message
            });
        }
    } 
}