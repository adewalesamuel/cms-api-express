"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const blog_post_image_1 = __importDefault(require("../../models/blog-post-image"));
const entity_1 = __importDefault(require("./entity"));
class BlogPostImageFactory {
    constructor() { }
    entityToModel(blogPostImage) {
        return blog_post_image_1.default.build({
            id: blogPostImage.id,
            blog_post_id: blogPostImage.blog_post_id,
            author_name: blogPostImage.author_name,
            author_email: blogPostImage.author_email,
            content: blogPostImage.content,
            is_approved: blogPostImage.is_approved,
            createdAt: blogPostImage.createdAt,
            updatedAt: blogPostImage.updatedAt,
            deletedAt: blogPostImage.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('blog_post_id') || null, model.getDataValue('author_name') || null, model.getDataValue('author_email') || null, model.getDataValue('content') || null, model.getDataValue('is_approved') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = BlogPostImageFactory;
//# sourceMappingURL=factory.js.map