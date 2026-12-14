import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import LayoutBindingEntity from "../core/layout-binding/entity";
import LayoutBindingFactory from "../core/layout-binding/factory";
import LayoutBindingSerializer from "../core/layout-binding/serializer";
import LayoutBindingRepository from "../core/layout-binding/repository";
import LayoutBindingValidator from "../core/layout-binding/validator";
import LayoutBindingService from "../core/layout-binding/service";

const ENDPOINT = `${config.apiPrefix}/layout-bindings`;
const layoutBindingRouter = Router();
const layoutBindingValidator = new LayoutBindingValidator;
const layoutBindingSerializer = new LayoutBindingSerializer;
const layoutBindingService = new LayoutBindingService(
    new LayoutBindingRepository(new LayoutBindingFactory)
);

layoutBindingRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [layoutBindings, meta] = (
        page ?
        await layoutBindingService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await layoutBindingService.getAll(), {}]
    );
    const data = layoutBindingSerializer.serializeMany(
        layoutBindings as LayoutBindingEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

layoutBindingRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = layoutBindingValidator.validate(
        req.body || {}, false
    );
    const layoutBinding = await layoutBindingService.save(validated);
    const data = layoutBindingSerializer.serialize(layoutBinding);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

layoutBindingRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const layoutBinding = await layoutBindingService.findById(id);
    const data = layoutBindingSerializer.serialize(layoutBinding);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

layoutBindingRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = layoutBindingValidator.validate(
        req.body || {}, true
    );
    const layoutBinding = await layoutBindingService.update(
        id, validated
    );
    const data = layoutBindingSerializer.serialize(layoutBinding);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

layoutBindingRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const layoutBinding = await layoutBindingService.delete(id);
    const data = layoutBindingSerializer.serialize(layoutBinding);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default layoutBindingRouter;