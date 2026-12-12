import JobOffer from "../../models/job-offer";
import JobOfferEntity from "./entity";
import { IJobOfferFactory } from "./interfaces";

export default class JobOfferFactory implements IJobOfferFactory {

    constructor(){}
    
    entityToModel(jobOffer: JobOfferEntity): JobOffer {
        return JobOffer.build(
            {
                id: jobOffer.id,
               	job_id:jobOffer.job_id,
				title:jobOffer.title,
				location:jobOffer.location,
				level:jobOffer.level,
				description:jobOffer.description,
				employment_type:jobOffer.employment_type,
				salary:jobOffer.salary,
				publication_date:jobOffer.publication_date,
				expiration_date:jobOffer.expiration_date,
				is_active:jobOffer.is_active,
				createdAt: jobOffer.createdAt,
                updatedAt: jobOffer.updatedAt,
                deletedAt: jobOffer.deletedAt,

            }
        )
    }

    modelToEntity(model: JobOffer): JobOfferEntity {
        return new JobOfferEntity(
            model.getDataValue('id') || null,
            model.getDataValue('job_id') || null,
			model.getDataValue('title') || null,
			model.getDataValue('location') || null,
			model.getDataValue('level') || null,
			model.getDataValue('description') || null,
			model.getDataValue('employment_type') || null,
			model.getDataValue('salary') || null,
			model.getDataValue('publication_date') || null,
			model.getDataValue('expiration_date') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}