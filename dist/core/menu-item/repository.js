"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const menu_item_1 = __importDefault(require("../../models/menu-item"));
class MenuItemRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await menu_item_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await menu_item_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const menuItems = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [menuItems, metaData];
    }
    async getById(id) {
        const model = await menu_item_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(menuItem) {
        const model = this.factory.entityToModel(menuItem);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, menuItem) {
        const model = await menu_item_1.default.findByPk(id);
        if (!model)
            return menuItem;
        model.set({
            menu_id: menuItem.menu_id ?? model.getDataValue('menu_id'),
            label: menuItem.label ?? model.getDataValue('label'),
            url: menuItem.url ?? model.getDataValue('url'),
            sort_order: menuItem.sort_order ?? model.getDataValue('sort_order'),
            is_active: menuItem.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await menu_item_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? menu_item_1.default.build());
    }
}
exports.default = MenuItemRepository;
//# sourceMappingURL=repository.js.map