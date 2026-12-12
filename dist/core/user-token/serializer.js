"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserTokenSerializer {
    constructor() { }
    serialize(userToken) {
        return {
            id: userToken.id,
            user_id: userToken.user_id,
            jti: userToken.jti,
            ip: userToken.ip,
            user_agent: userToken.user_agent,
            expires_at: userToken.expires_at,
            revoked_at: userToken.revoked_at,
            user: !userToken.user ? null : {
                id: userToken.user.id,
                first_name: userToken.user.first_name,
                last_name: userToken.user.last_name,
            }
        };
    }
    serializeMany(userTokens) {
        return userTokens.map(this.serialize);
    }
}
exports.default = UserTokenSerializer;
//# sourceMappingURL=serializer.js.map