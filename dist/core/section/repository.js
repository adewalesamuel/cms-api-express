"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const section_1 = __importDefault(require("../../models/section"));
class SectionRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await section_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await section_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const sections = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [sections, metaData];
    }
    async getById(id) {
        const model = await section_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(section) {
        const model = this.factory.entityToModel(section);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, section) {
        const model = await section_1.default.findByPk(id);
        if (!model)
            return section;
        model.set({
            page_id: section.page_id ?? model.getDataValue('page_id'),
            section_type: section.section_type ?? model.getDataValue('section_type'),
            component: section.component ?? model.getDataValue('component'),
            title: section.title ?? model.getDataValue('title'),
            href: section.href ?? model.getDataValue('href'),
            content: section.content ?? model.getDataValue('content'),
            sort_order: section.sort_order ?? model.getDataValue('sort_order'),
            is_active: section.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await section_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? section_1.default.build());
    }
}
exports.default = SectionRepository;
//# sourceMappingURL=repository.js.map