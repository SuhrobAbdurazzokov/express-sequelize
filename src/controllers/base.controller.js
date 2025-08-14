import { successRes } from "../utils/success-res.js";
import { AppError } from "../error/AppError.js";

export class BaseController {
    constructor(Table) {
        this.Table = Table;
    }

    create = async (req, res, next) => {
        try {
            const data = await this.Table.create(req.body);

            return successRes(res, data, 201);
        } catch (error) {
            next(error);
        }
    };

    findAll = async (_req, res, next) => {
        try {
            const data = await this.Table.findAll({ include: { all: true } });

            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    };

    findByid = async (req, res, next) => {
        try {
            const data = await this.Table.findByPk(req.params.id, {
                include: { all: true },
            });

            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    };

    update = async (req, res, next) => {
        try {
            const data = await this.Table.update(req.body, {
                where: { id: req.params.id },
                returning: true,
            });

            if (data[0] === 0) {
                throw new AppError("Not found", 404);
            }

            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    };

    delete = async (req, res, next) => {
        const data = await this.Table.destroy({ where: { id: req.params.id } });
        if (data[0] === 0) {
            throw new AppError("Not found", 404);
        }

        return successRes(res);
    };
}
