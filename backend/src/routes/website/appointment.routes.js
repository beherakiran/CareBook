import express from "express";
import auth from "../../middleware/auth.middleware.js";
import { book, cancelAppointment, myAppointments } from "../../controllers/website/appointment.controller.js";

const route = express.Router();

export default (server) => {
  route.post("/bookAppointment",auth,book);
  route.post("/myAppointments",auth,myAppointments)
  route.patch("/cancelAppointment/:appointment_id", auth, cancelAppointment);

  server.use("/api/website/user/appointment", route);
};
