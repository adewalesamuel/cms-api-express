"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ServiceEntity {
    id;
    name;
    icon;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, name, icon, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.name = name;
        this.icon = icon;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = ServiceEntity;
//# sourceMappingURL=entity.js.map