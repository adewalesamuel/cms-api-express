import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import RegionEntity from "../core/region/entity";
import RegionFactory from "../core/region/factory";
import RegionSerializer from "../core/region/serializer";
import RegionRepository from "../core/region/repository";
import RegionValidator from "../core/region/validator";
import RegionService from "../core/region/service";

const ENDPOINT = `${config.apiPrefix}/regions`;
const regionRouter = Router();
const regionValidator = new RegionValidator;
const regionSerializer = new RegionSerializer;
const regionService = new RegionService(
    new RegionRepository(new RegionFactory)
);

regionRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [regions, meta] = (
        page ?
        await regionService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await regionService.getAll(), {}]
    );
    const data = regionSerializer.serializeMany(
        regions as RegionEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

regionRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = regionValidator.validate(
        req.body || {}, false
    );
    const region = await regionService.save(validated);
    const data = regionSerializer.serialize(region);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

regionRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const region = await regionService.findById(id);
    const data = regionSerializer.serialize(region);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

regionRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = regionValidator.validate(
        req.body || {}, true
    );
    const region = await regionService.update(
        id, validated
    );
    const data = regionSerializer.serialize(region);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

regionRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const region = await regionService.delete(id);
    const data = regionSerializer.serialize(region);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default regionRouter;