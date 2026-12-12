"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PermissionEntity {
    id;
    label;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, label, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.label = label;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = PermissionEntity;
//# sourceMappingURL=entity.js.map