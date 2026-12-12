"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const faq_1 = __importDefault(require("../../schemas/faq"));
const entity_1 = __importDefault(require("./entity"));
class FaqValidator {
    schema = faq_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.question ?? null, validated.answer ?? null, validated.category ?? null, validated.sort_order ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = FaqValidator;
//# sourceMappingURL=validator.js.map