import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import MenuItemEntity from "../core/menu-item/entity";
import MenuItemFactory from "../core/menu-item/factory";
import MenuItemSerializer from "../core/menu-item/serializer";
import MenuItemRepository from "../core/menu-item/repository";
import MenuItemValidator from "../core/menu-item/validator";
import MenuItemService from "../core/menu-item/service";

const ENDPOINT = `${config.apiPrefix}/menu-items`;
const menuItemRouter = Router();
const menuItemValidator = new MenuItemValidator;
const menuItemSerializer = new MenuItemSerializer;
const menuItemService = new MenuItemService(
    new MenuItemRepository(new MenuItemFactory)
);

menuItemRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [menuItems, meta] = (
        page ?
        await menuItemService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await menuItemService.getAll(), {}]
    );
    const data = menuItemSerializer.serializeMany(
        menuItems as MenuItemEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

menuItemRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = menuItemValidator.validate(
        req.body || {}, false
    );
    const menuItem = await menuItemService.save(validated);
    const data = menuItemSerializer.serialize(menuItem);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

menuItemRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const menuItem = await menuItemService.findById(id);
    const data = menuItemSerializer.serialize(menuItem);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

menuItemRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = menuItemValidator.validate(
        req.body || {}, true
    );
    const menuItem = await menuItemService.update(
        id, validated
    );
    const data = menuItemSerializer.serialize(menuItem);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

menuItemRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const menuItem = await menuItemService.delete(id);
    const data = menuItemSerializer.serialize(menuItem);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default menuItemRouter;