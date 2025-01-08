import { ZodiacSignService } from "../services/astrologyService.js";

export class ZodiacSignController {
    constructor() {
        this.service = new ZodiacSignService();
    }

    async updateAllSigns(req, res) {
        try {
            const zodiacData = req.body;

            if (!Array.isArray(zodiacData)) {
                return res.status(400).json({
                    success: false,
                    message: 'Request body must be an array of zodiac signs'
                });
            }

            const result = await this.service.updateAllSigns(zodiacData);

            res.status(200).json({
                success: true,
                message: 'Zodiac signs updated successfully',
                data: result
            });
        } catch (error) {
            console.error("Error updating zodiac signs:", error);
            res.status(500).json({
                success: false,
                message: 'Error updating zodiac signs',
                error: error.message
            });
        }
    }

    async getAllSigns(req, res) {
        try {
            const signs = await this.service.getAllSigns();

            res.status(200).json({
                success: true,
                data: signs
            });
        } catch (error) {
            console.error("Error fetching zodiac signs:", error);
            res.status(500).json({
                success: false,
                message: 'Error fetching zodiac signs',
                error: error.message
            });
        }
    }
}
