"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class JobOfferSerializer {
    constructor() { }
    serialize(jobOffer) {
        return {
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
        };
    }
    serializeMany(jobOffers) {
        return jobOffers.map(this.serialize);
    }
}
exports.default = JobOfferSerializer;
//# sourceMappingURL=serializer.js.map