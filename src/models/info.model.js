import sequelize from "../db/index.js";
import { DataTypes } from "sequelize";

const Info = sequelize.define("info", {
    description: { type: DataTypes.TEXT, allowNull: false },
    published_year: { type: DataTypes.STRING, allowNull: false },
});

export default Info;
