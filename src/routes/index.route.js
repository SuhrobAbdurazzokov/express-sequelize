import { Router } from "express";
import libraryRouter from "./library.route.js";
import authorRouter from "./author.route.js";
import bookRouter from "./book.route.js";
import infoRouter from "./info.route.js";

const router = Router();

router
    .use("/lib", libraryRouter)
    .use("/author", authorRouter)
    .use("/book", bookRouter)
    .use("/info", infoRouter);

export default router;
