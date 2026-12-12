"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class JobEntity {
    id;
    title;
    description;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, title, description, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = JobEntity;
//# sourceMappingURL=entity.js.map