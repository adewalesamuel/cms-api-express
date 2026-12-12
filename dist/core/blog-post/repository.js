"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const blog_post_1 = __importDefault(require("../../models/blog-post"));
class BlogPostRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await blog_post_1.default.findAll({ include: 'User' });
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await blog_post_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
            include: 'User'
        });
        const blogPosts = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [blogPosts, metaData];
    }
    async getAllByUserId(userId) {
        const models = await blog_post_1.default.findAll({
            where: { user_id: userId },
            include: 'User',
        });
        return models.map(this.factory.modelToEntity);
    }
    async getPaginatedByUserId(userId, page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await blog_post_1.default.findAndCountAll({
            where: { user_id: userId },
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const blogPosts = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [blogPosts, metaData];
    }
    async getById(id) {
        const model = await blog_post_1.default.findByPk(id, { include: 'User' });
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async getByUserId(id, userId) {
        const model = await blog_post_1.default.findOne({
            where: {
                id: id,
                user_id: userId
            }
        });
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(blogPost) {
        const model = this.factory.entityToModel(blogPost);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, blogPost) {
        const model = await blog_post_1.default.findByPk(id);
        if (!model)
            return blogPost;
        model.set({
            user_id: blogPost.user_id ?? model.getDataValue('user_id'),
            title: blogPost.title ?? model.getDataValue('title'),
            slug: blogPost.slug ?? model.getDataValue('slug'),
            excerpt: blogPost.excerpt ?? model.getDataValue('excerpt'),
            content: blogPost.content ?? model.getDataValue('content'),
            published_at: blogPost.published_at ?? model.getDataValue('published_at'),
            is_active: blogPost.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await blog_post_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? blog_post_1.default.build());
    }
}
exports.default = BlogPostRepository;
//# sourceMappingURL=repository.js.map