"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const layout_binding_1 = __importDefault(require("../../schemas/layout-binding"));
const entity_1 = __importDefault(require("./entity"));
class LayoutBindingValidator {
    schema = layout_binding_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.layout_type ?? null, validated.page_id ?? null, validated.section_ids ?? null, null, null, null);
    }
}
exports.default = LayoutBindingValidator;
//# sourceMappingURL=validator.js.map