import express from "express";
import { adminLogin, userLogin } from "../controllers/authController.js";

const router = express.Router();

router.post("/admin", adminLogin);
router.post("/user", userLogin);

export default router;
