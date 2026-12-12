"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const blog_post_1 = __importDefault(require("../../models/blog-post"));
const entity_1 = __importDefault(require("./entity"));
class BlogPostFactory {
    constructor() { }
    entityToModel(blogPost) {
        return blog_post_1.default.build({
            id: blogPost.id,
            user_id: blogPost.user_id,
            title: blogPost.title,
            slug: blogPost.slug,
            excerpt: blogPost.excerpt,
            content: blogPost.content,
            published_at: blogPost.published_at,
            is_active: blogPost.is_active,
            createdAt: blogPost.createdAt,
            updatedAt: blogPost.updatedAt,
            deletedAt: blogPost.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('user_id') || null, model.getDataValue('title') || null, model.getDataValue('slug') || null, model.getDataValue('excerpt') || null, model.getDataValue('content') || null, model.getDataValue('published_at') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null, model.getDataValue('User') || null);
    }
}
exports.default = BlogPostFactory;
//# sourceMappingURL=factory.js.map