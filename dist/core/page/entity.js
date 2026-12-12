"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PageEntity {
    id;
    title;
    slug;
    meta_title;
    meta_description;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, title, slug, meta_title, meta_description, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.title = title;
        this.slug = slug;
        this.meta_title = meta_title;
        this.meta_description = meta_description;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = PageEntity;
//# sourceMappingURL=entity.js.map