"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MenuEntity {
    id;
    label;
    slug;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, label, slug, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.label = label;
        this.slug = slug;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = MenuEntity;
//# sourceMappingURL=entity.js.map