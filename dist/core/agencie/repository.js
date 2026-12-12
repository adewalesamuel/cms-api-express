"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const agencie_1 = __importDefault(require("../../models/agencie"));
class AgencieRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await agencie_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await agencie_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const agencies = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [agencies, metaData];
    }
    async getById(id) {
        const model = await agencie_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(agencie) {
        const model = this.factory.entityToModel(agencie);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, agencie) {
        const model = await agencie_1.default.findByPk(id);
        if (!model)
            return agencie;
        model.set({
            name: agencie.name ?? model.getDataValue('name'),
            banner: agencie.banner ?? model.getDataValue('banner'),
            location: agencie.location ?? model.getDataValue('location'),
            phone: agencie.phone ?? model.getDataValue('phone'),
            has_gab: agencie.has_gab ?? model.getDataValue('has_gab'),
            region_id: agencie.region_id ?? model.getDataValue('region_id'),
            service_ids: agencie.service_ids ?? model.getDataValue('service_ids'),
            is_active: agencie.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await agencie_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? agencie_1.default.build());
    }
}
exports.default = AgencieRepository;
//# sourceMappingURL=repository.js.map