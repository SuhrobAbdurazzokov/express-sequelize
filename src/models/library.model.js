import sequelize from "../db/index.js";
import { DataTypes, STRING } from "sequelize";

const Library = sequelize.define("library", {
    name: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING, allowNull: false },
});

export default Library;