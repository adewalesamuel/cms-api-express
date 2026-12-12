"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const menu_item_1 = __importDefault(require("../../models/menu-item"));
const entity_1 = __importDefault(require("./entity"));
class MenuItemFactory {
    constructor() { }
    entityToModel(menuItem) {
        return menu_item_1.default.build({
            id: menuItem.id,
            menu_id: menuItem.menu_id,
            label: menuItem.label,
            url: menuItem.url,
            sort_order: menuItem.sort_order,
            is_active: menuItem.is_active,
            createdAt: menuItem.createdAt,
            updatedAt: menuItem.updatedAt,
            deletedAt: menuItem.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('menu_id') || null, model.getDataValue('label') || null, model.getDataValue('url') || null, model.getDataValue('sort_order') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = MenuItemFactory;
//# sourceMappingURL=factory.js.map