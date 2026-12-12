"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const role_1 = __importDefault(require("../../schemas/role"));
const entity_1 = __importDefault(require("./entity"));
class RoleValidator {
    schema = role_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.label ?? null, validated.permission_ids ?? null, validated.is_active ?? null, null, null, null);
    }
}
exports.default = RoleValidator;
//# sourceMappingURL=validator.js.map