import { Request, Response, Router } from "express";
import { httpStatus, UnauthorizedException } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import { getUserAuthEntity } from "../utils/auth";
import UserTokenEntity from "../core/user-token/entity";
import UserTokenFactory from "../core/user-token/factory";
import UserTokenSerializer from "../core/user-token/serializer";
import UserTokenRepository from "../core/user-token/repository";
import UserTokenValidator from "../core/user-token/validator";
import UserTokenService from "../core/user-token/service";

const ENDPOINT = `${config.apiPrefix}/user-tokens`;
const userTokenRouter = Router();
const userTokenValidator = new UserTokenValidator;
const userTokenSerializer = new UserTokenSerializer;
const userTokenService = new UserTokenService(
    new UserTokenRepository(new UserTokenFactory)
);

userTokenRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [userTokens, meta] = (
        page ?
        await userTokenService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await userTokenService.getAll(), {}]
    );
    const data = userTokenSerializer.serializeMany(
        userTokens as UserTokenEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});
    
userTokenRouter.get(
    `/user${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const user = getUserAuthEntity(req.headers.authorization);
    
    if (!user.id) throw new UnauthorizedException;

    const [userTokens, meta] = (
        page ?
        await userTokenService.getPaginatedByUserId(
            user.id, page, CONSTS.MAX_PAGE_SIZE, 
        ) :
        [await userTokenService.getAllByUserId(user.id), {}]
    );
    const data = userTokenSerializer.serializeMany(
        userTokens as UserTokenEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

userTokenRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = userTokenValidator.validate(
        req.body || {}, false
    );
    const userToken = await userTokenService.save(validated);
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});
    
userTokenRouter.post(
    `/user${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const user = getUserAuthEntity(req.headers.authorization);
    if (!user.id) throw new UnauthorizedException;
    const validated = userTokenValidator.validate(
        req.body || {}, false
    );
    const userToken = await userTokenService.saveByUserId(
        validated, user.id
    );
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

userTokenRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const userToken = await userTokenService.findById(id);
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});
    
userTokenRouter.get(
    `/user${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const user = getUserAuthEntity(req.headers.authorization);
    
    if (!user.id) throw new UnauthorizedException;

    const userToken = await userTokenService.findByUserId(
        id, user.id
    );
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

userTokenRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = userTokenValidator.validate(
        req.body || {}, true
    );
    const userToken = await userTokenService.update(
        id, validated
    );
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});
    
userTokenRouter.put(
    `/user${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const user = getUserAuthEntity(req.headers.authorization);
    
    if (!user.id) throw new UnauthorizedException;

    const validated = userTokenValidator.validate(
        req.body || {}, true
    );
    const userToken = await userTokenService.updateByUserId(
        id, validated, user.id
    );
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

userTokenRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const userToken = await userTokenService.delete(id);
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
    
userTokenRouter.delete(
    `/user${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const user = getUserAuthEntity(req.headers.authorization);
    
    if (!user.id) throw new UnauthorizedException;

    const userToken = await userTokenService.delete(id);
    const data = userTokenSerializer.serialize(userToken);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default userTokenRouter;