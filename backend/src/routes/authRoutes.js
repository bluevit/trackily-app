import express from "express";
import { googleAuth, joinWithCode } from "../controllers/authController.js";

const router = express.Router();

router.post("/google-auth", googleAuth);
router.post("/join-family", joinWithCode);

export default router;
