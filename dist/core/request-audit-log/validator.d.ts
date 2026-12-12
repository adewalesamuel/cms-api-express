import RequestAuditLogEntity from "./entity";
import { IRequestAuditLogValidator } from "./interfaces";
export default class RequestAuditLogValidator implements IRequestAuditLogValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): RequestAuditLogEntity;
}
//# sourceMappingURL=validator.d.ts.map