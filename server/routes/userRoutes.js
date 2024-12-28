import express from "express";
import { createUser, getUsers } from "../controllers/userController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", createUser);
router.get("/all", authenticateToken, getUsers);

export default router;
