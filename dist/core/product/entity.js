"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ProductEntity {
    id;
    banner;
    title;
    description;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, banner, title, description, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.banner = banner;
        this.title = title;
        this.description = description;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = ProductEntity;
//# sourceMappingURL=entity.js.map