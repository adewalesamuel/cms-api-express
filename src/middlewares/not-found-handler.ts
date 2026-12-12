import { Request, Response } from "express";
import { BadRequestException } from "node-http-exceptions";

const notFoundHandler = (
    req: Request, 
    _res: Response, 
): void => {
    throw new BadRequestException(
        `path ${req.path} not found`
    );
}

export default notFoundHandler