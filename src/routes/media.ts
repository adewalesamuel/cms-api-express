import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import MediaEntity from "../core/media/entity";
import MediaFactory from "../core/media/factory";
import MediaSerializer from "../core/media/serializer";
import MediaRepository from "../core/media/repository";
import MediaValidator from "../core/media/validator";
import MediaService from "../core/media/service";

const ENDPOINT = `${config.apiPrefix}/medias`;
const mediaRouter = Router();
const mediaValidator = new MediaValidator;
const mediaSerializer = new MediaSerializer;
const mediaService = new MediaService(
    new MediaRepository(new MediaFactory)
);

mediaRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [medias, meta] = (
        page ?
        await mediaService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await mediaService.getAll(), {}]
    );
    const data = mediaSerializer.serializeMany(
        medias as MediaEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

mediaRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = mediaValidator.validate(
        req.body || {}, false
    );
    const media = await mediaService.save(validated);
    const data = mediaSerializer.serialize(media);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

mediaRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const media = await mediaService.findById(id);
    const data = mediaSerializer.serialize(media);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

mediaRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = mediaValidator.validate(
        req.body || {}, true
    );
    const media = await mediaService.update(
        id, validated
    );
    const data = mediaSerializer.serialize(media);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

mediaRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const media = await mediaService.delete(id);
    const data = mediaSerializer.serialize(media);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default mediaRouter;