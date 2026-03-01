import { Router } from "express";
import { getLocations } from "../controllers/locations.controller.js";

const routerInstance = Router();

routerInstance.get("/", getLocations);

export default routerInstance;