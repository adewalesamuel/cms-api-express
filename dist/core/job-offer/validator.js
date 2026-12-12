"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const job_offer_1 = __importDefault(require("../../schemas/job-offer"));
const entity_1 = __importDefault(require("./entity"));
class JobOfferValidator {
    schema = job_offer_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.job_id ?? null, validated.title ?? null, validated.location ?? null, validated.level ?? null, validated.description ?? null, validated.employment_type ?? null, validated.salary ?? null, validated.publication_date?.toLocaleDateString() || null, validated.expiration_date?.toLocaleDateString() || null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = JobOfferValidator;
//# sourceMappingURL=validator.js.map