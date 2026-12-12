"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class RequestAuditLogSerializer {
    constructor() { }
    serialize(requestAuditLog) {
        return {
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
        };
    }
    serializeMany(requestAuditLogs) {
        return requestAuditLogs.map(this.serialize);
    }
}
exports.default = RequestAuditLogSerializer;
//# sourceMappingURL=serializer.js.map