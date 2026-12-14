import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import UserEntity from "../core/user/entity";
import UserFactory from "../core/user/factory";
import UserSerializer from "../core/user/serializer";
import UserRepository from "../core/user/repository";
import UserValidator from "../core/user/validator";
import UserService from "../core/user/service";

const ENDPOINT = `${config.apiPrefix}/users`;
const userRouter = Router();
const userValidator = new UserValidator;
const userSerializer = new UserSerializer;
const userService = new UserService(
    new UserRepository(new UserFactory)
);

userRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [users, meta] = (
        page ?
        await userService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await userService.getAll(), {}]
    );
    const data = userSerializer.serializeMany(
        users as UserEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

userRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = userValidator.validate(
        req.body || {}, false
    );
    const user = await userService.save(validated);
    const data = userSerializer.serialize(user);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

userRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const user = await userService.findById(id);
    const data = userSerializer.serialize(user);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

userRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = userValidator.validate(
        req.body || {}, true
    );
    const user = await userService.update(
        id, validated
    );
    const data = userSerializer.serialize(user);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

userRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const user = await userService.delete(id);
    const data = userSerializer.serialize(user);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default userRouter;