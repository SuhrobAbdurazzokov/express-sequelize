import express from "express";
import config from "./config/index.js";
import sequelize from "./db/index.js";
import { globalError } from "./error/global-handle.js";
import router from "./routes/index.route.js";

const PORT = config.PORT;

const app = express();

app.use(express.json());

export class Application {
    static async connectDB() {
        try {
            await sequelize.authenticate();
            console.log("Server connected to the database");

            await sequelize.sync({ alter: true });

            app.use("/api", router);

            console.log("Sync...");
        } catch (error) {
            console.log("Error on connecting to the postgres: ", error.message);
            process.exit(1);
        }
    }

    static async start() {
        try {
            await this.connectDB();

            app.use(globalError);

            app.listen(PORT, () =>
                console.log("Server running on port: ", PORT)
            );
        } catch (error) {
            console.log("Error on Application page: ", error.message);
        }
    }
}
