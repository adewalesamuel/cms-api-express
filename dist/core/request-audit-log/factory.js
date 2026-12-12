"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const request_audit_log_1 = __importDefault(require("../../models/request-audit-log"));
const entity_1 = __importDefault(require("./entity"));
class RequestAuditLogFactory {
    constructor() { }
    entityToModel(requestAuditLog) {
        return request_audit_log_1.default.build({
            id: requestAuditLog.id,
            user_id: requestAuditLog.user_id,
            action: requestAuditLog.action,
            payload: requestAuditLog.payload,
            http_method: requestAuditLog.http_method,
            path: requestAuditLog.path,
            status_code: requestAuditLog.status_code,
            duration_ms: requestAuditLog.duration_ms,
            ip: requestAuditLog.ip,
            user_agent: requestAuditLog.user_agent,
            createdAt: requestAuditLog.createdAt,
            updatedAt: requestAuditLog.updatedAt,
            deletedAt: requestAuditLog.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('user_id') || null, model.getDataValue('action') || null, model.getDataValue('payload') || null, model.getDataValue('http_method') || null, model.getDataValue('path') || null, model.getDataValue('status_code') || null, model.getDataValue('duration_ms') || null, model.getDataValue('ip') || null, model.getDataValue('user_agent') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = RequestAuditLogFactory;
//# sourceMappingURL=factory.js.map