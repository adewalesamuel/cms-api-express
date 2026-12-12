"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const request_audit_log_1 = __importDefault(require("../../schemas/request-audit-log"));
const entity_1 = __importDefault(require("./entity"));
class RequestAuditLogValidator {
    schema = request_audit_log_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.user_id ?? null, validated.action ?? null, validated.payload ?? null, validated.http_method ?? null, validated.path ?? null, validated.status_code ?? null, validated.duration_ms ?? null, validated.ip ?? null, validated.user_agent ?? null, null, null, null);
    }
}
exports.default = RequestAuditLogValidator;
//# sourceMappingURL=validator.js.map