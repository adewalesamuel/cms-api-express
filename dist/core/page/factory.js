"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const page_1 = __importDefault(require("../../models/page"));
const entity_1 = __importDefault(require("./entity"));
class PageFactory {
    constructor() { }
    entityToModel(page) {
        return page_1.default.build({
            id: page.id,
            title: page.title,
            slug: page.slug,
            meta_title: page.meta_title,
            meta_description: page.meta_description,
            is_active: page.is_active,
            createdAt: page.createdAt,
            updatedAt: page.updatedAt,
            deletedAt: page.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('title') || null, model.getDataValue('slug') || null, model.getDataValue('meta_title') || null, model.getDataValue('meta_description') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = PageFactory;
//# sourceMappingURL=factory.js.map