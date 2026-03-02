import app from "./app.js";
import { initializeDatabase } from "./database/database.js";

const PORT: number = 8000;

async function startServer() {
  await initializeDatabase();

  app.listen(PORT, () => {
    console.log(`Port number is ${PORT}`);
  });
}

startServer();
