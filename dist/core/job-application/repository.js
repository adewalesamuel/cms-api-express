"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const job_application_1 = __importDefault(require("../../models/job-application"));
class JobApplicationRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await job_application_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await job_application_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const jobApplications = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [jobApplications, metaData];
    }
    async getById(id) {
        const model = await job_application_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(jobApplication) {
        const model = this.factory.entityToModel(jobApplication);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, jobApplication) {
        const model = await job_application_1.default.findByPk(id);
        if (!model)
            return jobApplication;
        model.set({
            last_name: jobApplication.last_name ?? model.getDataValue('last_name'),
            first_name: jobApplication.first_name ?? model.getDataValue('first_name'),
            email: jobApplication.email ?? model.getDataValue('email'),
            phone: jobApplication.phone ?? model.getDataValue('phone'),
            job_offer_id: jobApplication.job_offer_id ?? model.getDataValue('job_offer_id'),
            message: jobApplication.message ?? model.getDataValue('message'),
            cover_letter_url: jobApplication.cover_letter_url ?? model.getDataValue('cover_letter_url'),
            cv_url: jobApplication.cv_url ?? model.getDataValue('cv_url'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await job_application_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? job_application_1.default.build());
    }
}
exports.default = JobApplicationRepository;
//# sourceMappingURL=repository.js.map