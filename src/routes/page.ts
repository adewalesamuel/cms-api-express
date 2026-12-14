import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import PageEntity from "../core/page/entity";
import PageFactory from "../core/page/factory";
import PageSerializer from "../core/page/serializer";
import PageRepository from "../core/page/repository";
import PageValidator from "../core/page/validator";
import PageService from "../core/page/service";

const ENDPOINT = `${config.apiPrefix}/pages`;
const pageRouter = Router();
const pageValidator = new PageValidator;
const pageSerializer = new PageSerializer;
const pageService = new PageService(
    new PageRepository(new PageFactory)
);

pageRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [pages, meta] = (
        page ?
        await pageService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await pageService.getAll(), {}]
    );
    const data = pageSerializer.serializeMany(
        pages as PageEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

pageRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = pageValidator.validate(
        req.body || {}, false
    );
    const page = await pageService.save(validated);
    const data = pageSerializer.serialize(page);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

pageRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const page = await pageService.findById(id);
    const data = pageSerializer.serialize(page);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

pageRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = pageValidator.validate(
        req.body || {}, true
    );
    const page = await pageService.update(
        id, validated
    );
    const data = pageSerializer.serialize(page);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

pageRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const page = await pageService.delete(id);
    const data = pageSerializer.serialize(page);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default pageRouter;