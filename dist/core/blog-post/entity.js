"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BlogPostEntity {
    id;
    user_id;
    title;
    slug;
    excerpt;
    content;
    published_at;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    user;
    constructor(id, user_id, title, slug, excerpt, content, published_at, is_active, createdAt, updatedAt, deletedAt, user) {
        this.id = id;
        this.user_id = user_id;
        this.title = title;
        this.slug = slug;
        this.excerpt = excerpt;
        this.content = content;
        this.published_at = published_at;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
        this.user = user;
    }
}
exports.default = BlogPostEntity;
//# sourceMappingURL=entity.js.map