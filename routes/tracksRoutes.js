import express from "express";
import { controlPlayback } from "../controllers/playbackController.js";

const router = express.Router();

router.post("/:action", controlPlayback);

export default router;
