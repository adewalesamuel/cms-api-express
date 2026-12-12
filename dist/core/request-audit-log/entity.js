"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class RequestAuditLogEntity {
    id;
    user_id;
    action;
    payload;
    http_method;
    path;
    status_code;
    duration_ms;
    ip;
    user_agent;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, user_id, action, payload, http_method, path, status_code, duration_ms, ip, user_agent, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.user_id = user_id;
        this.action = action;
        this.payload = payload;
        this.http_method = http_method;
        this.path = path;
        this.status_code = status_code;
        this.duration_ms = duration_ms;
        this.ip = ip;
        this.user_agent = user_agent;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = RequestAuditLogEntity;
//# sourceMappingURL=entity.js.map