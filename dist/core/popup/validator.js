"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const popup_1 = __importDefault(require("../../schemas/popup"));
const entity_1 = __importDefault(require("./entity"));
class PopupValidator {
    schema = popup_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.page_id ?? null, validated.title ?? null, validated.content_type ?? null, validated.media_url ?? null, validated.link_url ?? null, validated.starts_at?.toLocaleDateString() || null, validated.ends_at?.toLocaleDateString() || null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = PopupValidator;
//# sourceMappingURL=validator.js.map