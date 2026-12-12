"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const blog_categorie_1 = __importDefault(require("../../models/blog-categorie"));
class BlogCategorieRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await blog_categorie_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await blog_categorie_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const blogCategories = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [blogCategories, metaData];
    }
    async getById(id) {
        const model = await blog_categorie_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(blogCategorie) {
        const model = this.factory.entityToModel(blogCategorie);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, blogCategorie) {
        const model = await blog_categorie_1.default.findByPk(id);
        if (!model)
            return blogCategorie;
        model.set({
            slug: blogCategorie.slug ?? model.getDataValue('slug'),
            label: blogCategorie.label ?? model.getDataValue('label'),
            description: blogCategorie.description ?? model.getDataValue('description'),
            is_active: blogCategorie.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await blog_categorie_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? blog_categorie_1.default.build());
    }
}
exports.default = BlogCategorieRepository;
//# sourceMappingURL=repository.js.map