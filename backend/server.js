import express from "express";
import cors from "cors"
import dotenv from "dotenv";
import { uploadDir } from "./src/middleware/upload.middleware.js";

dotenv.config();

const server = express();
const PORT = process.env.PORT ;

server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use("/uploads", express.static(uploadDir));
 
const allowedOrigins = process.env.FRONTEND_URL.split(",").map(
  (origin) => origin.trim()
);

server.use(cors({
  origin:allowedOrigins,
  methods:["GET","POST","PUT","PATCH","DELETE"],
  allowedHeaders:["Content-Type","Authorization"],
}))

import connectDb from "./src/config/db.js";
import { connectCloudinary } from "./src/config/cloudinary.js";

import userRoutes from "./src/routes/website/user.routes.js";
import adminRoutes from "./src/routes/admin/admin.routes.js"
import adminServiceRoutes from "./src/routes/admin/service.routes.js"
import userServiceRoutes from  "./src/routes/website/service.routes.js"
import adminSlotRoutes from "./src/routes/admin/slot.routes.js"
import userSlotRoutes from "./src/routes/website/slot.routes.js"
import adminAppointmentRoutes from "./src/routes/admin/appointment.routes.js"
import userAppontmentRoutes from "./src/routes/website/appointment.routes.js"
import errorHandler from "./src/middleware/error.middleware.js";
import dashboardRoutes from "./src/routes/admin/dashboard.routes.js";

await connectDb();
connectCloudinary();

server.get("/",(req,res)=>{
    res.send("Welcome to CareBook")
})

//admin
adminRoutes(server)
adminServiceRoutes(server)
adminSlotRoutes(server)
adminAppointmentRoutes(server)
dashboardRoutes(server);

//website
userRoutes(server)
userServiceRoutes(server)
userSlotRoutes(server)
userAppontmentRoutes(server)

server.use(errorHandler)

server.listen(PORT,()=>{
  console.log(`server is running on port ${PORT}`);
})


