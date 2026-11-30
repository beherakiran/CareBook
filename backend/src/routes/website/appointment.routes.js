import express from "express";
import auth from "../../middleware/auth.middleware.js";
import { book } from "../../controllers/website/appointment.controller.js";

const route = express.Router();

export default (server) => {
  route.post("/bookAppointment",auth,book);

  server.use("/api/website/user/appointment", route);
};
