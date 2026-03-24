import { Router } from "express";
import { getProfile, updateStudentConfig, updateGoogleAppPassword } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

router.get("/me", authMiddleware, getProfile);
router.put("/student-config", authMiddleware, updateStudentConfig);
router.put("/google-password", authMiddleware, updateGoogleAppPassword);

export default router;
