import express from "express";
import healthRoutes from "./routes/health.routes.js";
import locationsRoutes from "./routes/locations.routes.js";
import { loggerMiddleware } from "./middlewares/logger.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());

app.use(loggerMiddleware);

app.use("/health", healthRoutes);
app.use("/api/locations", locationsRoutes);

app.use(errorHandler);

export default app;
