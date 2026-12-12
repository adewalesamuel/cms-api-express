"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class RegionEntity {
    id;
    name;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, name, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.name = name;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = RegionEntity;
//# sourceMappingURL=entity.js.map