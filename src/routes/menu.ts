import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import MenuEntity from "../core/menu/entity";
import MenuFactory from "../core/menu/factory";
import MenuSerializer from "../core/menu/serializer";
import MenuRepository from "../core/menu/repository";
import MenuValidator from "../core/menu/validator";
import MenuService from "../core/menu/service";

const ENDPOINT = `${config.apiPrefix}/menus`;
const menuRouter = Router();
const menuValidator = new MenuValidator;
const menuSerializer = new MenuSerializer;
const menuService = new MenuService(
    new MenuRepository(new MenuFactory)
);

menuRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [menus, meta] = (
        page ?
        await menuService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await menuService.getAll(), {}]
    );
    const data = menuSerializer.serializeMany(
        menus as MenuEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

menuRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = menuValidator.validate(
        req.body || {}, false
    );
    const menu = await menuService.save(validated);
    const data = menuSerializer.serialize(menu);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

menuRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const menu = await menuService.findById(id);
    const data = menuSerializer.serialize(menu);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

menuRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = menuValidator.validate(
        req.body || {}, true
    );
    const menu = await menuService.update(
        id, validated
    );
    const data = menuSerializer.serialize(menu);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

menuRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const menu = await menuService.delete(id);
    const data = menuSerializer.serialize(menu);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default menuRouter;