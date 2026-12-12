"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const job_application_1 = __importDefault(require("../../schemas/job-application"));
const entity_1 = __importDefault(require("./entity"));
class JobApplicationValidator {
    schema = job_application_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.last_name ?? null, validated.first_name ?? null, validated.email ?? null, validated.phone ?? null, validated.job_offer_id ?? null, validated.message ?? null, validated.cover_letter_url ?? null, validated.cv_url ?? null, null, null, null);
    }
}
exports.default = JobApplicationValidator;
//# sourceMappingURL=validator.js.map