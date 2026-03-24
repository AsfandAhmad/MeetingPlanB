import { Router } from "express";
import { getLandingData, submitContact } from "../controllers/publicController.js";

const router = Router();

router.get("/landing-data", getLandingData);
router.post("/contact", submitContact);

export default router;
