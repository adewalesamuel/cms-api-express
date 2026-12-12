"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserTokenEntity {
    id;
    user_id;
    jti;
    ip;
    user_agent;
    expires_at;
    revoked_at;
    createdAt;
    updatedAt;
    deletedAt;
    user;
    constructor(id, user_id, jti, ip, user_agent, expires_at, revoked_at, createdAt, updatedAt, deletedAt, user) {
        this.id = id;
        this.user_id = user_id;
        this.jti = jti;
        this.ip = ip;
        this.user_agent = user_agent;
        this.expires_at = expires_at;
        this.revoked_at = revoked_at;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
        this.user = user;
    }
}
exports.default = UserTokenEntity;
//# sourceMappingURL=entity.js.map