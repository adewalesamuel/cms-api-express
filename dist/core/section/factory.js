"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const section_1 = __importDefault(require("../../models/section"));
const entity_1 = __importDefault(require("./entity"));
class SectionFactory {
    constructor() { }
    entityToModel(section) {
        return section_1.default.build({
            id: section.id,
            page_id: section.page_id,
            section_type: section.section_type,
            component: section.component,
            title: section.title,
            href: section.href,
            content: section.content,
            sort_order: section.sort_order,
            is_active: section.is_active,
            createdAt: section.createdAt,
            updatedAt: section.updatedAt,
            deletedAt: section.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('page_id') || null, model.getDataValue('section_type') || null, model.getDataValue('component') || null, model.getDataValue('title') || null, model.getDataValue('href') || null, model.getDataValue('content') || null, model.getDataValue('sort_order') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = SectionFactory;
//# sourceMappingURL=factory.js.map