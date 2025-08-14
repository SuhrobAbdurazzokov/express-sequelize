import { Sequelize } from "sequelize";
import config from "../config/index.js";

const sequelize = new Sequelize(config.PG_DB, config.PG_USER, config.PG_PASS, {
    host: config.PG_HOST,
    port: config.PG_PORT || 5432,
    dialect: "postgres",
    logging: false,
});

export default sequelize;
