import express from "express";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { protectedRouteController } from "../controllers/protectedRouteController.js";

const router = express.Router();

// Protected route, which requires JWT authentication
router.get("/protected-route", authenticateToken, protectedRouteController);

export default router;
