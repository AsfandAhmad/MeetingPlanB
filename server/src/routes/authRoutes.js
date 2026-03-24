import { Router } from "express";
import { login, signup, initiateGoogleAuth, handleGoogleCallback } from "../controllers/authController.js";

const router = Router();

// Email/Password Auth
router.post("/signup", signup);
router.post("/login", login);

// Google OAuth
router.get("/google", initiateGoogleAuth);
router.get("/google/callback", handleGoogleCallback);

export default router;
