import express from 'express';
import { retreatController } from '../controllers/retreatsController.js';
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get('/', retreatController.getAllRetreats);
router.get('/byMonthandYear', retreatController.getRetreatsByMonthAndYear);
router.get('/previousRetreats', retreatController.getPreviousRetreats)
router.post('/', authenticateToken, retreatController.createRetreat);
router.put('/:id', authenticateToken, retreatController.updateRetreat);
router.delete('/:id', authenticateToken, retreatController.deleteRetreat);


export const retreatRoutes = router;