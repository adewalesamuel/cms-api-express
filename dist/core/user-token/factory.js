"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_token_1 = __importDefault(require("../../models/user-token"));
const entity_1 = __importDefault(require("./entity"));
class UserTokenFactory {
    constructor() { }
    entityToModel(userToken) {
        return user_token_1.default.build({
            id: userToken.id,
            user_id: userToken.user_id,
            jti: userToken.jti,
            ip: userToken.ip,
            user_agent: userToken.user_agent,
            expires_at: userToken.expires_at,
            revoked_at: userToken.revoked_at,
            createdAt: userToken.createdAt,
            updatedAt: userToken.updatedAt,
            deletedAt: userToken.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('user_id') || null, model.getDataValue('jti') || null, model.getDataValue('ip') || null, model.getDataValue('user_agent') || null, model.getDataValue('expires_at') || null, model.getDataValue('revoked_at') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null, model.getDataValue('user') || null);
    }
}
exports.default = UserTokenFactory;
//# sourceMappingURL=factory.js.map