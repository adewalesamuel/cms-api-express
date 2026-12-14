import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import PermissionEntity from "../core/permission/entity";
import PermissionFactory from "../core/permission/factory";
import PermissionSerializer from "../core/permission/serializer";
import PermissionRepository from "../core/permission/repository";
import PermissionValidator from "../core/permission/validator";
import PermissionService from "../core/permission/service";

const ENDPOINT = `${config.apiPrefix}/permissions`;
const permissionRouter = Router();
const permissionValidator = new PermissionValidator;
const permissionSerializer = new PermissionSerializer;
const permissionService = new PermissionService(
    new PermissionRepository(new PermissionFactory)
);

permissionRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [permissions, meta] = (
        page ?
        await permissionService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await permissionService.getAll(), {}]
    );
    const data = permissionSerializer.serializeMany(
        permissions as PermissionEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

permissionRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = permissionValidator.validate(
        req.body || {}, false
    );
    const permission = await permissionService.save(validated);
    const data = permissionSerializer.serialize(permission);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

permissionRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const permission = await permissionService.findById(id);
    const data = permissionSerializer.serialize(permission);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

permissionRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = permissionValidator.validate(
        req.body || {}, true
    );
    const permission = await permissionService.update(
        id, validated
    );
    const data = permissionSerializer.serialize(permission);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

permissionRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const permission = await permissionService.delete(id);
    const data = permissionSerializer.serialize(permission);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default permissionRouter;