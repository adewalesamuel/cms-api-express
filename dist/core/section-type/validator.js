"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const section_type_1 = __importDefault(require("../../schemas/section-type"));
const entity_1 = __importDefault(require("./entity"));
class SectionTypeValidator {
    schema = section_type_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.label ?? null, validated.code ?? null, validated.description ?? null, validated.allows_file_upload ?? null, validated.upload_profile ?? null, validated.sort_order ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = SectionTypeValidator;
//# sourceMappingURL=validator.js.map