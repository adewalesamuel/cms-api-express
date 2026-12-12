import requestAuditLogSchema from "../../schemas/request-audit-log";
import RequestAuditLogEntity from "./entity";
import { IRequestAuditLogValidator } from "./interfaces";

export default class RequestAuditLogValidator implements IRequestAuditLogValidator {
    private readonly schema = requestAuditLogSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): RequestAuditLogEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new RequestAuditLogEntity(
            null,
            validated.user_id ?? null,
			validated.action ?? null,
			validated.payload ?? null,
			validated.http_method ?? null,
			validated.path ?? null,
			validated.status_code ?? null,
			validated.duration_ms ?? null,
			validated.ip ?? null,
			validated.user_agent ?? null,
			null,
            null,
            null
        );
    }
}