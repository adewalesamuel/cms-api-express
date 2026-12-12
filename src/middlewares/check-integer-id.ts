import { NextFunction, Request, Response } from "express";
import { BadRequestException } from "node-http-exceptions";

const checkIntegerId = (
    req: Request, 
    _res: Response, 
    next: NextFunction
) => {
    const id = Number(req.params['id']);

    if (
        !Number.isInteger(id) ||
        id <= 0 ||
        id >= Number.MAX_SAFE_INTEGER
    ) {
        throw new BadRequestException(
            'id must be valid integer'
        );
    }

    next();
}

export default checkIntegerId;