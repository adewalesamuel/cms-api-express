import RequestAuditLogEntity from "./entity";
import { IRequestAuditLogSeriaizer } from "./interfaces";

export default class RequestAuditLogSerializer implements IRequestAuditLogSeriaizer {
    constructor(){}

    serialize(requestAuditLog: RequestAuditLogEntity): Record<string, unknown> {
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

    serializeMany(requestAuditLogs: RequestAuditLogEntity[]): Record<string, unknown>[] {
        return requestAuditLogs.map(this.serialize);
    }
}