"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const request_audit_log_1 = __importDefault(require("../../models/request-audit-log"));
class RequestAuditLogRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await request_audit_log_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await request_audit_log_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const requestAuditLogs = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [requestAuditLogs, metaData];
    }
    async getAllByUserId(userId) {
        const models = await request_audit_log_1.default.findAll({
            where: { user_id: userId }
        });
        return models.map(this.factory.modelToEntity);
    }
    async getPaginatedByUserId(userId, page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await request_audit_log_1.default.findAndCountAll({
            where: { user_id: userId },
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const requestAuditLogs = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [requestAuditLogs, metaData];
    }
    async getById(id) {
        const model = await request_audit_log_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async getByUserId(id, userId) {
        const model = await request_audit_log_1.default.findOne({
            where: {
                id: id,
                user_id: userId
            }
        });
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(requestAuditLog) {
        const model = this.factory.entityToModel(requestAuditLog);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, requestAuditLog) {
        const model = await request_audit_log_1.default.findByPk(id);
        if (!model)
            return requestAuditLog;
        model.set({
            user_id: requestAuditLog.user_id ?? model.getDataValue('user_id'),
            action: requestAuditLog.action ?? model.getDataValue('action'),
            payload: requestAuditLog.payload ?? model.getDataValue('payload'),
            http_method: requestAuditLog.http_method ?? model.getDataValue('http_method'),
            path: requestAuditLog.path ?? model.getDataValue('path'),
            status_code: requestAuditLog.status_code ?? model.getDataValue('status_code'),
            duration_ms: requestAuditLog.duration_ms ?? model.getDataValue('duration_ms'),
            ip: requestAuditLog.ip ?? model.getDataValue('ip'),
            user_agent: requestAuditLog.user_agent ?? model.getDataValue('user_agent'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await request_audit_log_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? request_audit_log_1.default.build());
    }
}
exports.default = RequestAuditLogRepository;
//# sourceMappingURL=repository.js.map