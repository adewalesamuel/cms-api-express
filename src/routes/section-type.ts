import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import SectionTypeEntity from "../core/section-type/entity";
import SectionTypeFactory from "../core/section-type/factory";
import SectionTypeSerializer from "../core/section-type/serializer";
import SectionTypeRepository from "../core/section-type/repository";
import SectionTypeValidator from "../core/section-type/validator";
import SectionTypeService from "../core/section-type/service";

const ENDPOINT = `${config.apiPrefix}/section-types`;
const sectionTypeRouter = Router();
const sectionTypeValidator = new SectionTypeValidator;
const sectionTypeSerializer = new SectionTypeSerializer;
const sectionTypeService = new SectionTypeService(
    new SectionTypeRepository(new SectionTypeFactory)
);

sectionTypeRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [sectionTypes, meta] = (
        page ?
        await sectionTypeService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await sectionTypeService.getAll(), {}]
    );
    const data = sectionTypeSerializer.serializeMany(
        sectionTypes as SectionTypeEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

sectionTypeRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = sectionTypeValidator.validate(
        req.body || {}, false
    );
    const sectionType = await sectionTypeService.save(validated);
    const data = sectionTypeSerializer.serialize(sectionType);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

sectionTypeRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const sectionType = await sectionTypeService.findById(id);
    const data = sectionTypeSerializer.serialize(sectionType);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

sectionTypeRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = sectionTypeValidator.validate(
        req.body || {}, true
    );
    const sectionType = await sectionTypeService.update(
        id, validated
    );
    const data = sectionTypeSerializer.serialize(sectionType);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

sectionTypeRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const sectionType = await sectionTypeService.delete(id);
    const data = sectionTypeSerializer.serialize(sectionType);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default sectionTypeRouter;