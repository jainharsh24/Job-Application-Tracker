import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication,
    getDashboardStats
} from "../controllers/applicationController.js";

const router = express.Router();

router.use(protect);

router.get("/dashboard/stats", getDashboardStats);

router.post("/", createApplication);
router.get("/", getApplications);

router.get("/:id", getApplicationById);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);

export default router;