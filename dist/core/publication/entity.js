"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PublicationEntity {
    id;
    image_url;
    title;
    description;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, image_url, title, description, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.image_url = image_url;
        this.title = title;
        this.description = description;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = PublicationEntity;
//# sourceMappingURL=entity.js.map