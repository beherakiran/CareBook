import express from "express"
import auth from "../../middleware/auth.middleware.js";
import { details, view } from "../../controllers/website/slot.controller.js";
const route = express.Router();


export default (server)=>{
    route.get("/view",auth,view)
    route.get("/details/:id",details);

    server.use("/api/website/user/slot",route)
}