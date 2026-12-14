import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import RoleEntity from "../core/role/entity";
import RoleFactory from "../core/role/factory";
import RoleSerializer from "../core/role/serializer";
import RoleRepository from "../core/role/repository";
import RoleValidator from "../core/role/validator";
import RoleService from "../core/role/service";

const ENDPOINT = `${config.apiPrefix}/roles`;
const roleRouter = Router();
const roleValidator = new RoleValidator;
const roleSerializer = new RoleSerializer;
const roleService = new RoleService(
    new RoleRepository(new RoleFactory)
);

roleRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [roles, meta] = (
        page ?
        await roleService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await roleService.getAll(), {}]
    );
    const data = roleSerializer.serializeMany(
        roles as RoleEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

roleRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = roleValidator.validate(
        req.body || {}, false
    );
    const role = await roleService.save(validated);
    const data = roleSerializer.serialize(role);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

roleRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const role = await roleService.findById(id);
    const data = roleSerializer.serialize(role);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

roleRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = roleValidator.validate(
        req.body || {}, true
    );
    const role = await roleService.update(
        id, validated
    );
    const data = roleSerializer.serialize(role);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

roleRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const role = await roleService.delete(id);
    const data = roleSerializer.serialize(role);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default roleRouter;