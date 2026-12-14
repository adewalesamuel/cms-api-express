import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import PublicationEntity from "../core/publication/entity";
import PublicationFactory from "../core/publication/factory";
import PublicationSerializer from "../core/publication/serializer";
import PublicationRepository from "../core/publication/repository";
import PublicationValidator from "../core/publication/validator";
import PublicationService from "../core/publication/service";

const ENDPOINT = `${config.apiPrefix}/publications`;
const publicationRouter = Router();
const publicationValidator = new PublicationValidator;
const publicationSerializer = new PublicationSerializer;
const publicationService = new PublicationService(
    new PublicationRepository(new PublicationFactory)
);

publicationRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [publications, meta] = (
        page ?
        await publicationService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await publicationService.getAll(), {}]
    );
    const data = publicationSerializer.serializeMany(
        publications as PublicationEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

publicationRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = publicationValidator.validate(
        req.body || {}, false
    );
    const publication = await publicationService.save(validated);
    const data = publicationSerializer.serialize(publication);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

publicationRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const publication = await publicationService.findById(id);
    const data = publicationSerializer.serialize(publication);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

publicationRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = publicationValidator.validate(
        req.body || {}, true
    );
    const publication = await publicationService.update(
        id, validated
    );
    const data = publicationSerializer.serialize(publication);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

publicationRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const publication = await publicationService.delete(id);
    const data = publicationSerializer.serialize(publication);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default publicationRouter;