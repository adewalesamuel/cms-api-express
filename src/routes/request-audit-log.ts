import { Request, Response, Router } from "express";
import { httpStatus } from "node-http-exceptions";

import config from "../config";
import CONSTS from "../constants";
import RequestAuditLogEntity from "../core/request-audit-log/entity";
import RequestAuditLogFactory from "../core/request-audit-log/factory";
import RequestAuditLogSerializer from "../core/request-audit-log/serializer";
import RequestAuditLogRepository from "../core/request-audit-log/repository";
import RequestAuditLogValidator from "../core/request-audit-log/validator";
import RequestAuditLogService from "../core/request-audit-log/service";
import checkIntegerId from "../middlewares/check-integer-id";

const ENDPOINT = `${config.apiPrefix}/request-audit-logs`;
const requestAuditLogRouter = Router();
const requestAuditLogValidator = new RequestAuditLogValidator();
const requestAuditLogSerializer = new RequestAuditLogSerializer();
const requestAuditLogService = new RequestAuditLogService(
    new RequestAuditLogRepository(new RequestAuditLogFactory())
);

requestAuditLogRouter.get(
    `${ENDPOINT}`, 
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

requestAuditLogRouter.post(
    `${ENDPOINT}`, 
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

requestAuditLogRouter.get(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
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

requestAuditLogRouter.put(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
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

requestAuditLogRouter.delete(
    `${ENDPOINT}/:id`,
    checkIntegerId, 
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
	
export default requestAuditLogRouter;