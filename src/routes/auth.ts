import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";
import config from "../config";
import JwtSessionManager from "../libs/jwt";
import BcryptCrypto from "../libs/crypto";
import UserEntity from "../core/user/entity";
import UserSerializer from "../core/user/serializer";
import UserFactory from "../core/user/factory";
import UserRepository from "../core/user/repository";
import { LoginValidator, RegisterValidator } from "../core/auth/validator";
import { AuthService } from "../core/auth/service";


const ENDPOINT = `${config.apiPrefix}`;
const authRouter = Router();
const registerValidator = new RegisterValidator;
const loginValidator = new LoginValidator;
const userSerializer = new UserSerializer
const authService = new AuthService(
    new UserRepository(
        new UserFactory()
    ),
    new JwtSessionManager,
    new BcryptCrypto
)

authRouter.post(
    `${ENDPOINT}/register`,
    async (req: Request, res: Response) => {

        const validated = registerValidator.validate(
            req.body || {}
        );
        const [user, token] = await authService.register(validated);
        const data = userSerializer.serialize(user as UserEntity);
        const response = {
            success: true,
            data,
            token,
        };

        return res.status(httpStatus.CREATED).send(response);
    }
)

authRouter.post(
    `${ENDPOINT}/login`,
    async (req: Request, res: Response) => {

        const validated = loginValidator.validate(
            req.body || {}
        );
        const [user, token] = await authService.login(validated);
        const data = userSerializer.serialize(user as UserEntity);
        const response = {
            success: true,
            data,
            token,
        };

        return res.status(httpStatus.CREATED).send(response);
    }
)

export default authRouter;