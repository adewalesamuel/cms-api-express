import { NextFunction, Request, Response } from "express";
import { ForbiddenException } from "node-http-exceptions";
import { getBearerToken } from "../utils/auth";
import JwtSessionManager from "../libs/jwt";

export const checkAuthUser = (
    req: Request, 
    _res: Response, 
    next: NextFunction
) => {
    const jwtSessionManager = new JwtSessionManager;
    const bearerToken = getBearerToken(req.headers.authorization);
    if (!bearerToken ||
        !jwtSessionManager.isTokenValid(bearerToken)
    ) {
        throw new ForbiddenException(
            'token is not valid'
        );
    }

    next();
}