"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const media_1 = __importDefault(require("../../schemas/media"));
const entity_1 = __importDefault(require("./entity"));
class MediaValidator {
    schema = media_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.kind ?? null, validated.original_name ?? null, validated.mime_type ?? null, validated.size_in_bytes ?? null, validated.url ?? null, null, null, null);
    }
}
exports.default = MediaValidator;
//# sourceMappingURL=validator.js.map