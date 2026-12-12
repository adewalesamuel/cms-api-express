"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const blog_post_image_1 = __importDefault(require("../../models/blog-post-image"));
class BlogPostImageRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await blog_post_image_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await blog_post_image_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const blogPostImages = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [blogPostImages, metaData];
    }
    async getById(id) {
        const model = await blog_post_image_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(blogPostImage) {
        const model = this.factory.entityToModel(blogPostImage);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, blogPostImage) {
        const model = await blog_post_image_1.default.findByPk(id);
        if (!model)
            return blogPostImage;
        model.set({
            blog_post_id: blogPostImage.blog_post_id ?? model.getDataValue('blog_post_id'),
            author_name: blogPostImage.author_name ?? model.getDataValue('author_name'),
            author_email: blogPostImage.author_email ?? model.getDataValue('author_email'),
            content: blogPostImage.content ?? model.getDataValue('content'),
            is_approved: blogPostImage.is_approved ?? model.getDataValue('is_approved'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await blog_post_image_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? blog_post_image_1.default.build());
    }
}
exports.default = BlogPostImageRepository;
//# sourceMappingURL=repository.js.map