import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import ServiceEntity from "../core/service/entity";
import ServiceFactory from "../core/service/factory";
import ServiceSerializer from "../core/service/serializer";
import ServiceRepository from "../core/service/repository";
import ServiceValidator from "../core/service/validator";
import ServiceService from "../core/service/service";

const ENDPOINT = `${config.apiPrefix}/services`;
const serviceRouter = Router();
const serviceValidator = new ServiceValidator;
const serviceSerializer = new ServiceSerializer;
const serviceService = new ServiceService(
    new ServiceRepository(new ServiceFactory)
);

serviceRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [services, meta] = (
        page ?
        await serviceService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await serviceService.getAll(), {}]
    );
    const data = serviceSerializer.serializeMany(
        services as ServiceEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

serviceRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = serviceValidator.validate(
        req.body || {}, false
    );
    const service = await serviceService.save(validated);
    const data = serviceSerializer.serialize(service);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

serviceRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const service = await serviceService.findById(id);
    const data = serviceSerializer.serialize(service);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

serviceRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = serviceValidator.validate(
        req.body || {}, true
    );
    const service = await serviceService.update(
        id, validated
    );
    const data = serviceSerializer.serialize(service);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

serviceRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const service = await serviceService.delete(id);
    const data = serviceSerializer.serialize(service);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default serviceRouter;