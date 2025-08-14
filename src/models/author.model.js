import sequelize from "../db/index.js";
import { DataTypes } from "sequelize";

const Author = sequelize.define("author", {
    full_name: { type: DataTypes.STRING, allowNull: false },
    birth_year: { type: DataTypes.STRING, allowNull: false },
});

export default Author;
