import express from "express";
import { getDashboardMetrics } from "../controllers/dashboardController";
const router = express.Router();

router.get("/metrics", getDashboardMetrics); //http://localhost:8000/dashboard/metrics

export default router;
