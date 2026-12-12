"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BlogCategorieEntity {
    id;
    slug;
    label;
    description;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, slug, label, description, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.slug = slug;
        this.label = label;
        this.description = description;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = BlogCategorieEntity;
//# sourceMappingURL=entity.js.map