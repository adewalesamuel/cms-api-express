"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BlogPostImageSerializer {
    constructor() { }
    serialize(blogPostImage) {
        return {
            id: blogPostImage.id,
            blog_post_id: blogPostImage.blog_post_id,
            author_name: blogPostImage.author_name,
            author_email: blogPostImage.author_email,
            content: blogPostImage.content,
            is_approved: blogPostImage.is_approved,
        };
    }
    serializeMany(blogPostImages) {
        return blogPostImages.map(this.serialize);
    }
}
exports.default = BlogPostImageSerializer;
//# sourceMappingURL=serializer.js.map