"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const service_1 = __importDefault(require("../../schemas/service"));
const entity_1 = __importDefault(require("./entity"));
class ServiceValidator {
    schema = service_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.name ?? null, validated.icon ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = ServiceValidator;
//# sourceMappingURL=validator.js.map