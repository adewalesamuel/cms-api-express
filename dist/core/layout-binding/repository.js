"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const layout_binding_1 = __importDefault(require("../../models/layout-binding"));
class LayoutBindingRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await layout_binding_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await layout_binding_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const layoutBindings = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [layoutBindings, metaData];
    }
    async getById(id) {
        const model = await layout_binding_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(layoutBinding) {
        const model = this.factory.entityToModel(layoutBinding);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, layoutBinding) {
        const model = await layout_binding_1.default.findByPk(id);
        if (!model)
            return layoutBinding;
        model.set({
            layout_type: layoutBinding.layout_type ?? model.getDataValue('layout_type'),
            page_id: layoutBinding.page_id ?? model.getDataValue('page_id'),
            section_ids: layoutBinding.section_ids ?? model.getDataValue('section_ids'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await layout_binding_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? layout_binding_1.default.build());
    }
}
exports.default = LayoutBindingRepository;
//# sourceMappingURL=repository.js.map