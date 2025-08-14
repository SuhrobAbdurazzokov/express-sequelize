import Library from "./library.model.js";
import Author from "./author.model.js";
import Book from "./book.model.js";
import Info from "./info.model.js";

Library.hasMany(Book, {
    foreignKey: "libraryId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});

Book.belongsTo(Library, {
    foreignKey: "libraryId",
});

Author.hasMany(Book, {
    foreignKey: "authorId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});

Book.belongsTo(Author, { foreignKey: "authorId" });

Book.hasMany(Info, {
    foreignKey: "bookId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});

Info.belongsTo(Info, { foreignKey: "bookiId" });

export { Library, Book, Author, Info };
