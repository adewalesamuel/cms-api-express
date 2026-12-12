"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_1 = __importDefault(require("../../schemas/user"));
const entity_1 = __importDefault(require("./entity"));
class UserValidator {
    schema = user_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.first_name ?? null, validated.last_name ?? null, validated.email ?? null, validated.email_verified_at?.toLocaleDateString() || null, validated.password ?? null, null, null, null);
    }
}
exports.default = UserValidator;
//# sourceMappingURL=validator.js.map