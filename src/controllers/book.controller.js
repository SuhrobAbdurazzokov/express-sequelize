import { Book } from "../models/index.model.js";
import { BaseController } from "./base.controller.js";

class BookController extends BaseController {
    constructor() {
        super(Book);
    }
}

export default new BookController();
