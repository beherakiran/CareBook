import express from "express";
import auth from "../../middleware/auth.middleware.js";
import adminAuth from "../../middleware/adminAuth.js";
import { create, deleteSlot, details, update, view } from "../../controllers/admin/slot.controller.js";
const route = express.Router();

export default (server) => {
  route.post("/create",auth,adminAuth,create);
  route.post("/view",auth,adminAuth,view)
  route.post("/details/:id",auth,adminAuth,details)
  route.put("/update/:id",auth,adminAuth,update)
  route.delete("/delete/:id",auth,adminAuth,deleteSlot)


  server.use("/api/admin-panel/slot", route);
};
