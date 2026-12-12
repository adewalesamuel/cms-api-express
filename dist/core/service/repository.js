"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const service_1 = __importDefault(require("../../models/service"));
class ServiceRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await service_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await service_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const services = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [services, metaData];
    }
    async getById(id) {
        const model = await service_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(service) {
        const model = this.factory.entityToModel(service);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, service) {
        const model = await service_1.default.findByPk(id);
        if (!model)
            return service;
        model.set({
            name: service.name ?? model.getDataValue('name'),
            icon: service.icon ?? model.getDataValue('icon'),
            is_active: service.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await service_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? service_1.default.build());
    }
}
exports.default = ServiceRepository;
//# sourceMappingURL=repository.js.map