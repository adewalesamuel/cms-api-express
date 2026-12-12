"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BlogPostSerializer {
    constructor() { }
    serialize(blogPost) {
        return {
            id: blogPost.id,
            user_id: blogPost.user_id,
            title: blogPost.title,
            slug: blogPost.slug,
            excerpt: blogPost.excerpt,
            content: blogPost.content,
            published_at: blogPost.published_at,
            is_active: blogPost.is_active,
            user: !blogPost.user ? null : {
                id: blogPost.user.id,
                first_name: blogPost.user.first_name,
                last_name: blogPost.user.last_name,
                email: blogPost.user.email
            }
        };
    }
    serializeMany(blogPosts) {
        return blogPosts.map(this.serialize);
    }
}
exports.default = BlogPostSerializer;
//# sourceMappingURL=serializer.js.map