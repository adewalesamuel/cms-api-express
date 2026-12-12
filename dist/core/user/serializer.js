"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserSerializer {
    constructor() { }
    serialize(user) {
        return {
            id: user.id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            email_verified_at: user.email_verified_at,
        };
    }
    serializeMany(users) {
        return users.map(this.serialize);
    }
}
exports.default = UserSerializer;
//# sourceMappingURL=serializer.js.map