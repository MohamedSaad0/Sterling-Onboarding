import { Sequelize } from "sequelize";
import { Location } from "./models/location.model.js";


let sequelize: Sequelize;

export async function initializeDatabase(): Promise<void> {
    sequelize = new Sequelize("sterling", "root", "", {
        host: "127.0.0.1",
        dialect: "mysql",
        logging: false,
    });

try {
    await sequelize.authenticate();
    console.log("Database connected successfully");
    
    // Initialize models
    Location.initModel(sequelize);
    console.log("Models initialized successfully");

} catch (error) {
    console.error("Unable to connect to the database: ", error);
    process.exit(1);
}
}

export function getSequelize(): Sequelize {
    if (!sequelize) {
        throw new Error("Sequalize has not been initiated")
    }
    return sequelize;
}

export const models = {
    Location,
}