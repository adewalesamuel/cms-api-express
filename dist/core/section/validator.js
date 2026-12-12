"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const section_1 = __importDefault(require("../../schemas/section"));
const entity_1 = __importDefault(require("./entity"));
class SectionValidator {
    schema = section_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.page_id ?? null, validated.section_type ?? null, validated.component ?? null, validated.title ?? null, validated.href ?? null, validated.content ?? null, validated.sort_order ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = SectionValidator;
//# sourceMappingURL=validator.js.map