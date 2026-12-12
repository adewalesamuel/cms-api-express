"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const layout_binding_1 = __importDefault(require("../../models/layout-binding"));
const entity_1 = __importDefault(require("./entity"));
class LayoutBindingFactory {
    constructor() { }
    entityToModel(layoutBinding) {
        return layout_binding_1.default.build({
            id: layoutBinding.id,
            layout_type: layoutBinding.layout_type,
            page_id: layoutBinding.page_id,
            section_ids: layoutBinding.section_ids,
            createdAt: layoutBinding.createdAt,
            updatedAt: layoutBinding.updatedAt,
            deletedAt: layoutBinding.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('layout_type') || null, model.getDataValue('page_id') || null, model.getDataValue('section_ids') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = LayoutBindingFactory;
//# sourceMappingURL=factory.js.map