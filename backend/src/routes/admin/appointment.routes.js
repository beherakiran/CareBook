import express from "express";
import auth from "../../middleware/auth.middleware.js";
import adminAuth from "../../middleware/adminAuth.js";
import { updateStatus, view } from "../../controllers/admin/appointment.controller.js";

const route = express.Router();

export default (server) => {
  route.get("/view",auth,adminAuth,view);
  route.patch("/updateStatus/:id",auth,adminAuth,updateStatus)
  server.use("/api/admin-panel/appointment", route);
};
