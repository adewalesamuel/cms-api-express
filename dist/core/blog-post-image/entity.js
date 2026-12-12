"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BlogPostImageEntity {
    id;
    blog_post_id;
    author_name;
    author_email;
    content;
    is_approved;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, blog_post_id, author_name, author_email, content, is_approved, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.blog_post_id = blog_post_id;
        this.author_name = author_name;
        this.author_email = author_email;
        this.content = content;
        this.is_approved = is_approved;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = BlogPostImageEntity;
//# sourceMappingURL=entity.js.map