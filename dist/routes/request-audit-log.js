"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const node_http_exceptions_1 = require("node-http-exceptions");
const config_1 = __importDefault(require("../config"));
const constants_1 = __importDefault(require("../constants"));
const factory_1 = __importDefault(require("../core/request-audit-log/factory"));
const serializer_1 = __importDefault(require("../core/request-audit-log/serializer"));
const repository_1 = __importDefault(require("../core/request-audit-log/repository"));
const validator_1 = __importDefault(require("../core/request-audit-log/validator"));
const service_1 = __importDefault(require("../core/request-audit-log/service"));
const check_integer_id_1 = __importDefault(require("../middlewares/check-integer-id"));
const ENDPOINT = `${config_1.default.apiPrefix}/request-audit-logs`;
const requestAuditLogRouter = (0, express_1.Router)();
const requestAuditLogValidator = new validator_1.default();
const requestAuditLogSerializer = new serializer_1.default();
const requestAuditLogService = new service_1.default(new repository_1.default(new factory_1.default()));
requestAuditLogRouter.get(`${ENDPOINT}`, async (req, res) => {
    const page = Number(req.query['page']) || null;
    const [requestAuditLogs, meta] = (page ?
        await requestAuditLogService.getPaginated(page, constants_1.default.MAX_PAGE_SIZE) :
        [await requestAuditLogService.getAll(), {}]);
    const data = requestAuditLogSerializer.serializeMany(requestAuditLogs);
    const response = {
        data,
        ...meta,
        success: true,
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
requestAuditLogRouter.post(`${ENDPOINT}`, async (req, res) => {
    const validated = requestAuditLogValidator.validate(req.body || {}, false);
    const requestAuditLog = await requestAuditLogService.save(validated);
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.CREATED).send(response);
});
requestAuditLogRouter.get(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const requestAuditLog = await requestAuditLogService.findById(id);
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.OK).send(response);
});
requestAuditLogRouter.put(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const validated = requestAuditLogValidator.validate(req.body || {}, true);
    const requestAuditLog = await requestAuditLogService.update(id, validated);
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.ACCEPTED).send(response);
});
requestAuditLogRouter.delete(`${ENDPOINT}/:id`, check_integer_id_1.default, async (req, res) => {
    const id = Number(req.params['id']);
    const requestAuditLog = await requestAuditLogService.delete(id);
    const data = requestAuditLogSerializer.serialize(requestAuditLog);
    const response = {
        data,
        success: true
    };
    return res.status(node_http_exceptions_1.httpStatus.NO_CONTENT).send(response);
});
exports.default = requestAuditLogRouter;
//# sourceMappingURL=request-audit-log.js.map