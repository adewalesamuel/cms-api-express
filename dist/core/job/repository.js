"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const job_1 = __importDefault(require("../../models/job"));
class JobRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await job_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await job_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const jobs = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [jobs, metaData];
    }
    async getById(id) {
        const model = await job_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(job) {
        const model = this.factory.entityToModel(job);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, job) {
        const model = await job_1.default.findByPk(id);
        if (!model)
            return job;
        model.set({
            title: job.title ?? model.getDataValue('title'),
            description: job.description ?? model.getDataValue('description'),
            is_active: job.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await job_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? job_1.default.build());
    }
}
exports.default = JobRepository;
//# sourceMappingURL=repository.js.map