import { Author } from "../models/index.model.js";
import { BaseController } from "./base.controller.js";

class AuthorController extends BaseController {
    constructor() {
        super(Author);
    }
}

export default new AuthorController();
