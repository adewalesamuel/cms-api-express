"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const blog_categorie_1 = __importDefault(require("../../models/blog-categorie"));
const entity_1 = __importDefault(require("./entity"));
class BlogCategorieFactory {
    constructor() { }
    entityToModel(blogCategorie) {
        return blog_categorie_1.default.build({
            id: blogCategorie.id,
            slug: blogCategorie.slug,
            label: blogCategorie.label,
            description: blogCategorie.description,
            is_active: blogCategorie.is_active,
            createdAt: blogCategorie.createdAt,
            updatedAt: blogCategorie.updatedAt,
            deletedAt: blogCategorie.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('slug') || null, model.getDataValue('label') || null, model.getDataValue('description') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = BlogCategorieFactory;
//# sourceMappingURL=factory.js.map