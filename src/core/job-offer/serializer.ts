import JobOfferEntity from "./entity";
import { IJobOfferSeriaizer } from "./interfaces";

export default class JobOfferSerializer implements IJobOfferSeriaizer {
    constructor(){}

    serialize(jobOffer: JobOfferEntity): Record<string, unknown> {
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

    serializeMany(jobOffers: JobOfferEntity[]): Record<string, unknown>[] {
        return jobOffers.map(this.serialize);
    }
}