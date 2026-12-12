"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const publication_1 = __importDefault(require("../../schemas/publication"));
const entity_1 = __importDefault(require("./entity"));
class PublicationValidator {
    schema = publication_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.image_url ?? null, validated.title ?? null, validated.description ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = PublicationValidator;
//# sourceMappingURL=validator.js.map