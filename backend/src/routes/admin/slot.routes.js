import express from "express";
import auth from "../../middleware/auth.middleware.js";
import adminAuth from "../../middleware/adminAuth.js";
import { create } from "../../controllers/admin/slot.controller.js";
const route = express.Router();

export default (server) => {
  route.post("/create",auth,adminAuth,create);

  server.use("/api/admin-panel/slot", route);
};
