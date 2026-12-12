"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const menu_1 = __importDefault(require("../../models/menu"));
const entity_1 = __importDefault(require("./entity"));
class MenuFactory {
    constructor() { }
    entityToModel(menu) {
        return menu_1.default.build({
            id: menu.id,
            label: menu.label,
            slug: menu.slug,
            is_active: menu.is_active,
            createdAt: menu.createdAt,
            updatedAt: menu.updatedAt,
            deletedAt: menu.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('label') || null, model.getDataValue('slug') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = MenuFactory;
//# sourceMappingURL=factory.js.map