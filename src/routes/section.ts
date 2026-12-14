import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import SectionEntity from "../core/section/entity";
import SectionFactory from "../core/section/factory";
import SectionSerializer from "../core/section/serializer";
import SectionRepository from "../core/section/repository";
import SectionValidator from "../core/section/validator";
import SectionService from "../core/section/service";

const ENDPOINT = `${config.apiPrefix}/sections`;
const sectionRouter = Router();
const sectionValidator = new SectionValidator;
const sectionSerializer = new SectionSerializer;
const sectionService = new SectionService(
    new SectionRepository(new SectionFactory)
);

sectionRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [sections, meta] = (
        page ?
        await sectionService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await sectionService.getAll(), {}]
    );
    const data = sectionSerializer.serializeMany(
        sections as SectionEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

sectionRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = sectionValidator.validate(
        req.body || {}, false
    );
    const section = await sectionService.save(validated);
    const data = sectionSerializer.serialize(section);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

sectionRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const section = await sectionService.findById(id);
    const data = sectionSerializer.serialize(section);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

sectionRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = sectionValidator.validate(
        req.body || {}, true
    );
    const section = await sectionService.update(
        id, validated
    );
    const data = sectionSerializer.serialize(section);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

sectionRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const section = await sectionService.delete(id);
    const data = sectionSerializer.serialize(section);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default sectionRouter;