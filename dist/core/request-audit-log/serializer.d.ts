import RequestAuditLogEntity from "./entity";
import { IRequestAuditLogSeriaizer } from "./interfaces";
export default class RequestAuditLogSerializer implements IRequestAuditLogSeriaizer {
    constructor();
    serialize(requestAuditLog: RequestAuditLogEntity): Record<string, unknown>;
    serializeMany(requestAuditLogs: RequestAuditLogEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map