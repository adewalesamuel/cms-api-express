import RequestAuditLog from "../../models/request-audit-log";
import RequestAuditLogEntity from "./entity";
import { IRequestAuditLogFactory } from "./interfaces";
export default class RequestAuditLogFactory implements IRequestAuditLogFactory {
    constructor();
    entityToModel(requestAuditLog: RequestAuditLogEntity): RequestAuditLog;
    modelToEntity(model: RequestAuditLog): RequestAuditLogEntity;
}
//# sourceMappingURL=factory.d.ts.map