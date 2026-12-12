"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const contact_request_1 = __importDefault(require("../../schemas/contact-request"));
const entity_1 = __importDefault(require("./entity"));
class ContactRequestValidator {
    schema = contact_request_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.last_name ?? null, validated.first_name ?? null, validated.email ?? null, validated.phone ?? null, validated.subject ?? null, validated.message ?? null, validated.status ?? null, null, null, null);
    }
}
exports.default = ContactRequestValidator;
//# sourceMappingURL=validator.js.map