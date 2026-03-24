import { Router } from "express";
import { authMiddleware } from "../middleware/auth.js";
import { getSystemStatus } from "../controllers/systemController.js";

const router = Router();

router.get("/status", authMiddleware, getSystemStatus);

export default router;
