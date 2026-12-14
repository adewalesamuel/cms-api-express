import { Request, Response, Router } from "express";
import { httpStatus, UnauthorizedException } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import checkIntegerId from "../middlewares/check-integer-id";
import { checkAuthUser } from "../middlewares/check-auth-user";
import { getUserAuthEntity } from "../utils/auth";
import RequestAuditLogEntity from "../core/request-audit-log/entity";
import RequestAuditLogFactory from "../core/request-audit-log/factory";
import RequestAuditLogSerializer from "../core/request-audit-log/serializer";
import RequestAuditLogRepository from "../core/request-audit-log/repository";
import RequestAuditLogValidator from "../core/request-audit-log/validator";
import RequestAuditLogService from "../core/request-audit-log/service";

const ENDPOINT = `${config.apiPrefix}/request-audit-logs`;
const requestAuditLogRouter = Router();
const requestAuditLogValidator = new RequestAuditLogValidator;
const requestAuditLogSerializer = new RequestAuditLogSerializer;
const requestAuditLogService = new RequestAuditLogService(
    new RequestAuditLogRepository(new RequestAuditLogFactory)
);

requestAuditLogRouter.get(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const [requestAuditLogs, meta] = (
        page ?
        await requestAuditLogService.getPaginated(
            page, CONSTS.MAX_PAGE_SIZE
        ) :
        [await requestAuditLogService.getAll(), {}]
    );
    const data = requestAuditLogSerializer.serializeMany(
        requestAuditLogs as RequestAuditLogEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});
    
requestAuditLogRouter.get(
    `/user${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const page = Number(req.query['page']) || null;
    const user = getUserAuthEntity(req.headers.authorization);
    
    if (!user.id) throw new UnauthorizedException;

    const [requestAuditLogs, meta] = (
        page ?
        await requestAuditLogService.getPaginatedByUserId(
            user.id, page, CONSTS.MAX_PAGE_SIZE, 
        ) :
        [await requestAuditLogService.getAllByUserId(user.id), {}]
    );
    const data = requestAuditLogSerializer.serializeMany(
        requestAuditLogs as RequestAuditLogEntity[]
    );
    const response = {
        data,
        ...meta,
        success: true,
    }

    return res.status(httpStatus.OK).send(response);
});

requestAuditLogRouter.post(
    `${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const validated = requestAuditLogValidator.validate(
        req.body || {}, false
    );
    const requestAuditLog = await requestAuditLogService.save(validated);
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});
    
requestAuditLogRouter.post(
    `/user${ENDPOINT}`,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const user = getUserAuthEntity(req.headers.authorization);
    if (!user.id) throw new UnauthorizedException;
    const validated = requestAuditLogValidator.validate(
        req.body || {}, false
    );
    const requestAuditLog = await requestAuditLogService.saveByUserId(
        validated, user.id
    );
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.CREATED).send(response);

});

requestAuditLogRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const requestAuditLog = await requestAuditLogService.findById(id);
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});
    
requestAuditLogRouter.get(
    `/user${ENDPOINT}/:id`,
    checkIntegerId, 
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const user = getUserAuthEntity(req.headers.authorization);
    
    if (!user.id) throw new UnauthorizedException;

    const requestAuditLog = await requestAuditLogService.findByUserId(
        id, user.id
    );
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.OK).send(response);
});

requestAuditLogRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const validated = requestAuditLogValidator.validate(
        req.body || {}, true
    );
    const requestAuditLog = await requestAuditLogService.update(
        id, validated
    );
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});
    
requestAuditLogRouter.put(
    `/user${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {

    const id = Number(req.params['id']);
    const user = getUserAuthEntity(req.headers.authorization);
    
    if (!user.id) throw new UnauthorizedException;

    const validated = requestAuditLogValidator.validate(
        req.body || {}, true
    );
    const requestAuditLog = await requestAuditLogService.updateByUserId(
        id, validated, user.id
    );
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.ACCEPTED).send(response);
});

requestAuditLogRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const requestAuditLog = await requestAuditLogService.delete(id);
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
    
requestAuditLogRouter.delete(
    `/user${ENDPOINT}/:id`,
    checkIntegerId,
    checkAuthUser,
    async (req: Request, res: Response) => {
        
    const id = Number(req.params['id']);
    const user = getUserAuthEntity(req.headers.authorization);
    
    if (!user.id) throw new UnauthorizedException;

    const requestAuditLog = await requestAuditLogService.delete(id);
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    }

    return res.status(httpStatus.NO_CONTENT).send(response);
});
	
export default requestAuditLogRouter;