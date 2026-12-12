"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CommentsEntity {
    id;
    author_name;
    author_email;
    content;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, author_name, author_email, content, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.author_name = author_name;
        this.author_email = author_email;
        this.content = content;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = CommentsEntity;
//# sourceMappingURL=entity.js.map