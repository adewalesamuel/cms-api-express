"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const job_offer_1 = __importDefault(require("../../models/job-offer"));
const entity_1 = __importDefault(require("./entity"));
class JobOfferFactory {
    constructor() { }
    entityToModel(jobOffer) {
        return job_offer_1.default.build({
            id: jobOffer.id,
            job_id: jobOffer.job_id,
            title: jobOffer.title,
            location: jobOffer.location,
            level: jobOffer.level,
            description: jobOffer.description,
            employment_type: jobOffer.employment_type,
            salary: jobOffer.salary,
            publication_date: jobOffer.publication_date,
            expiration_date: jobOffer.expiration_date,
            is_active: jobOffer.is_active,
            createdAt: jobOffer.createdAt,
            updatedAt: jobOffer.updatedAt,
            deletedAt: jobOffer.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('job_id') || null, model.getDataValue('title') || null, model.getDataValue('location') || null, model.getDataValue('level') || null, model.getDataValue('description') || null, model.getDataValue('employment_type') || null, model.getDataValue('salary') || null, model.getDataValue('publication_date') || null, model.getDataValue('expiration_date') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = JobOfferFactory;
//# sourceMappingURL=factory.js.map