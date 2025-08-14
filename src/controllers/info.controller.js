import { Info } from "../models/index.model.js";
import { BaseController } from "./base.controller.js";

class InfoController extends BaseController {
    constructor() {
        super(Info);
    }
}

export default new InfoController();
