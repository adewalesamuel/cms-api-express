"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const job_offer_1 = __importDefault(require("../../models/job-offer"));
class JobOfferRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await job_offer_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await job_offer_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const jobOffers = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [jobOffers, metaData];
    }
    async getById(id) {
        const model = await job_offer_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(jobOffer) {
        const model = this.factory.entityToModel(jobOffer);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, jobOffer) {
        const model = await job_offer_1.default.findByPk(id);
        if (!model)
            return jobOffer;
        model.set({
            job_id: jobOffer.job_id ?? model.getDataValue('job_id'),
            title: jobOffer.title ?? model.getDataValue('title'),
            location: jobOffer.location ?? model.getDataValue('location'),
            level: jobOffer.level ?? model.getDataValue('level'),
            description: jobOffer.description ?? model.getDataValue('description'),
            employment_type: jobOffer.employment_type ?? model.getDataValue('employment_type'),
            salary: jobOffer.salary ?? model.getDataValue('salary'),
            publication_date: jobOffer.publication_date ?? model.getDataValue('publication_date'),
            expiration_date: jobOffer.expiration_date ?? model.getDataValue('expiration_date'),
            is_active: jobOffer.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await job_offer_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? job_offer_1.default.build());
    }
}
exports.default = JobOfferRepository;
//# sourceMappingURL=repository.js.map