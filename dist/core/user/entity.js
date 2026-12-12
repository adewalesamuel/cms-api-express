"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserEntity {
    id;
    first_name;
    last_name;
    email;
    email_verified_at;
    password;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, first_name, last_name, email, email_verified_at, password, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.first_name = first_name;
        this.last_name = last_name;
        this.email = email;
        this.email_verified_at = email_verified_at;
        this.password = password;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = UserEntity;
//# sourceMappingURL=entity.js.map