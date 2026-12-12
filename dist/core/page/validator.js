"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const page_1 = __importDefault(require("../../schemas/page"));
const entity_1 = __importDefault(require("./entity"));
class PageValidator {
    schema = page_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.title ?? null, validated.slug ?? null, validated.meta_title ?? null, validated.meta_description ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = PageValidator;
//# sourceMappingURL=validator.js.map