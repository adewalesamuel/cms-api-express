"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class RoleEntity {
    id;
    label;
    permission_ids;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, label, permission_ids, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.label = label;
        this.permission_ids = permission_ids;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = RoleEntity;
//# sourceMappingURL=entity.js.map