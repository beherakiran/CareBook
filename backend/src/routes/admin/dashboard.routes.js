import express from "express";
import auth from "../../middleware/auth.middleware.js";
import adminAuth from "../../middleware/adminAuth.js";
import { dashboardStats, recentAppointments } from "../../controllers/admin/dashboard.controller.js";

const route = express.Router();

export default (server) => {
  route.get("/stats", auth, adminAuth, dashboardStats);
  route.get("/recent-appointments", auth, adminAuth, recentAppointments);

  server.use("/api/admin-panel/dashboard", route);
};