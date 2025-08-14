import sequelize from "../db/index.js";
import { DataTypes } from "sequelize";

const Book = sequelize.define("book", {
    title: { type: DataTypes.STRING, allowNull: false, unique: true },
    price: { type: DataTypes.DECIMAL, allowNull: false },
});

export default Book;
