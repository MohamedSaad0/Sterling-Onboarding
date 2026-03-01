import { Router } from "express";
import { healthCheck } from "../controllers/health.controller.js";

const routerInstance = Router();

routerInstance.get("/", healthCheck);

export default routerInstance;
