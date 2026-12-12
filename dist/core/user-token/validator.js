"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_token_1 = __importDefault(require("../../schemas/user-token"));
const entity_1 = __importDefault(require("./entity"));
class UserTokenValidator {
    schema = user_token_1.default;
    constructor() { }
    validate(data, partial) {
        const validated = (partial ?
            this.schema.partial().parse(data) :
            this.schema.parse(data));
        return new entity_1.default(null, validated.user_id ?? null, validated.jti ?? null, validated.ip ?? null, validated.user_agent ?? null, validated.expires_at?.toLocaleDateString() || null, validated.revoked_at?.toLocaleDateString() || null, null, null, null, null);
    }
}
exports.default = UserTokenValidator;
//# sourceMappingURL=validator.js.map