"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_exceptions_1 = require("node-http-exceptions");
const zod_1 = require("zod");
const sequelize_1 = require("sequelize");
const errorHandler = (error, _req, res, _next) => {
    let statusCode = node_http_exceptions_1.httpStatus.INTERNAL_SERVER_ERROR;
    let response = {
        errors: {},
        message: error?.message,
        trace: error?.stack
    };
    if (error instanceof node_http_exceptions_1.HttpException) {
        statusCode = node_http_exceptions_1.httpStatus.BAD_REQUEST;
        if (error instanceof node_http_exceptions_1.NotFoundException)
            statusCode = node_http_exceptions_1.httpStatus.NOT_FOUND;
        if (error instanceof node_http_exceptions_1.ForbiddenException)
            statusCode = node_http_exceptions_1.httpStatus.FORBIDDEN;
        if (error instanceof node_http_exceptions_1.UnauthorizedException)
            statusCode = node_http_exceptions_1.httpStatus.UNAUTHORIZED;
        if (error instanceof node_http_exceptions_1.ConflictException)
            statusCode = node_http_exceptions_1.httpStatus.CONFLICT;
    }
    if (error instanceof zod_1.ZodError) {
        statusCode = (node_http_exceptions_1.httpStatus.UNPROCESSABLE_ENTITY);
        response.message = node_http_exceptions_1.UnprocessableEntityException.name;
        error.issues.forEach(issue => {
            response.errors[issue.path.join()] = issue.message;
        });
    }
    if (error instanceof sequelize_1.ValidationError) {
        response.message = error.name;
        error.errors.forEach(error => {
            response.errors[error.path] = error.message;
        });
    }
    res.status(statusCode);
    return res.send(response);
};
exports.default = errorHandler;
//# sourceMappingURL=error-handler.js.map