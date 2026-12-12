"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const menu_1 = __importDefault(require("../../models/menu"));
class MenuRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await menu_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await menu_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const menus = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [menus, metaData];
    }
    async getById(id) {
        const model = await menu_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(menu) {
        const model = this.factory.entityToModel(menu);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, menu) {
        const model = await menu_1.default.findByPk(id);
        if (!model)
            return menu;
        model.set({
            label: menu.label ?? model.getDataValue('label'),
            slug: menu.slug ?? model.getDataValue('slug'),
            is_active: menu.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await menu_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? menu_1.default.build());
    }
}
exports.default = MenuRepository;
//# sourceMappingURL=repository.js.map