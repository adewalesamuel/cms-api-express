"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const region_1 = __importDefault(require("../../models/region"));
class RegionRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await region_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await region_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const regions = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [regions, metaData];
    }
    async getById(id) {
        const model = await region_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(region) {
        const model = this.factory.entityToModel(region);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, region) {
        const model = await region_1.default.findByPk(id);
        if (!model)
            return region;
        model.set({
            name: region.name ?? model.getDataValue('name'),
            is_active: region.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await region_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? region_1.default.build());
    }
}
exports.default = RegionRepository;
//# sourceMappingURL=repository.js.map