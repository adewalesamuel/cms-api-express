"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const section_type_1 = __importDefault(require("../../models/section-type"));
class SectionTypeRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await section_type_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await section_type_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const sectionTypes = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [sectionTypes, metaData];
    }
    async getById(id) {
        const model = await section_type_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(sectionType) {
        const model = this.factory.entityToModel(sectionType);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, sectionType) {
        const model = await section_type_1.default.findByPk(id);
        if (!model)
            return sectionType;
        model.set({
            label: sectionType.label ?? model.getDataValue('label'),
            code: sectionType.code ?? model.getDataValue('code'),
            description: sectionType.description ?? model.getDataValue('description'),
            allows_file_upload: sectionType.allows_file_upload ?? model.getDataValue('allows_file_upload'),
            upload_profile: sectionType.upload_profile ?? model.getDataValue('upload_profile'),
            sort_order: sectionType.sort_order ?? model.getDataValue('sort_order'),
            is_active: sectionType.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await section_type_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? section_type_1.default.build());
    }
}
exports.default = SectionTypeRepository;
//# sourceMappingURL=repository.js.map