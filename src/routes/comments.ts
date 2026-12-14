import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import CommentsEntity from "../core/comments/entity";
import CommentsFactory from "../core/comments/factory";
import CommentsSerializer from "../core/comments/serializer";
import CommentsRepository from "../core/comments/repository";
import CommentsValidator from "../core/comments/validator";
import CommentsService from "../core/comments/service";

const ENDPOINT = `${config.apiPrefix}/commentss`;
const commentsRouter = Router();
const commentsValidator = new CommentsValidator;
const commentsSerializer = new CommentsSerializer;
const commentsService = new CommentsService(
    new CommentsRepository(new CommentsFactory)
);

commentsRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [commentss, meta] = (
        page ?
        await commentsService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await commentsService.getAll(), {}]
    );
    const data = commentsSerializer.serializeMany(
        commentss as CommentsEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

commentsRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = commentsValidator.validate(
        req.body || {}, false
    );
    const comments = await commentsService.save(validated);
    const data = commentsSerializer.serialize(comments);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

commentsRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const comments = await commentsService.findById(id);
    const data = commentsSerializer.serialize(comments);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

commentsRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = commentsValidator.validate(
        req.body || {}, true
    );
    const comments = await commentsService.update(
        id, validated
    );
    const data = commentsSerializer.serialize(comments);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

commentsRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const comments = await commentsService.delete(id);
    const data = commentsSerializer.serialize(comments);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default commentsRouter;