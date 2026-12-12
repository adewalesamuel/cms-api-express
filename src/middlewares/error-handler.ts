import { NextFunction, Request, Response } from "express";
import {
    ConflictException, 
    ForbiddenException, 
    HttpException, 
    httpStatus, 
    NotFoundException, 
    UnauthorizedException, 
    UnprocessableEntityException 
} from "node-http-exceptions";
import { ZodError } from "zod";
import { ErrorResponse } from "./types";
import { ValidationError } from "sequelize";

const errorHandler = (
    error: Error | unknown, 
    _req: Request, 
    res: Response, 
    _next: NextFunction
): Response<string, any> => {
    let statusCode = httpStatus.INTERNAL_SERVER_ERROR
    let response: ErrorResponse = {
        errors: {},
        message: (error as Error)?.message,
        trace: (error as Error)?.stack
    };

    if (error instanceof HttpException) {
        statusCode = httpStatus.BAD_REQUEST;

        if (error instanceof NotFoundException)
            statusCode = httpStatus.NOT_FOUND;
        if (error instanceof ForbiddenException)
            statusCode = httpStatus.FORBIDDEN;
        if (error instanceof UnauthorizedException)
            statusCode = httpStatus.UNAUTHORIZED;
        if (error instanceof ConflictException)
            statusCode = httpStatus.CONFLICT;
    }

    if (error instanceof ZodError) {
        statusCode = (httpStatus.UNPROCESSABLE_ENTITY);
        response.message = UnprocessableEntityException.name;
        error.issues.forEach(issue => {
            response.errors[issue.path.join()] = issue.message
        });
    }

    if (error instanceof ValidationError) {
        response.message = error.name;
        error.errors.forEach(error => {
            response.errors[error.path as string] = error.message 
        });
    } 

    res.status(statusCode);
    return res.send(response);
} 

export default errorHandler;