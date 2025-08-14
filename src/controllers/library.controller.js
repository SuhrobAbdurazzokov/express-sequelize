import { Library } from "../models/index.model.js";
import { BaseController } from "./base.controller.js";

class LibraryController extends BaseController {
    constructor() {
        super(Library);
    }
}

export default new LibraryController();
