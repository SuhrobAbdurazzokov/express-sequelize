import { Router } from "express";
import controller from "../controllers/library.controller.js";

const router = Router();

router
    .post("/", controller.create)
    .get("/", controller.findAll)
    .get("/:id", controller.findByid)
    .patch("/:id", controller.update)
    .delete("/:id", controller.delete);

export default router;
