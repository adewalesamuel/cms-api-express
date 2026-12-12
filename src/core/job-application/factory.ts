import JobApplication from "../../models/job-application";
import JobApplicationEntity from "./entity";
import { IJobApplicationFactory } from "./interfaces";

export default class JobApplicationFactory implements IJobApplicationFactory {

    constructor(){}
    
    entityToModel(jobApplication: JobApplicationEntity): JobApplication {
        return JobApplication.build(
            {
                id: jobApplication.id,
               	last_name:jobApplication.last_name,
				first_name:jobApplication.first_name,
				email:jobApplication.email,
				phone:jobApplication.phone,
				job_offer_id:jobApplication.job_offer_id,
				message:jobApplication.message,
				cover_letter_url:jobApplication.cover_letter_url,
				cv_url:jobApplication.cv_url,
				createdAt: jobApplication.createdAt,
                updatedAt: jobApplication.updatedAt,
                deletedAt: jobApplication.deletedAt,

            }
        )
    }

    modelToEntity(model: JobApplication): JobApplicationEntity {
        return new JobApplicationEntity(
            model.getDataValue('id') || null,
            model.getDataValue('last_name') || null,
			model.getDataValue('first_name') || null,
			model.getDataValue('email') || null,
			model.getDataValue('phone') || null,
			model.getDataValue('job_offer_id') || null,
			model.getDataValue('message') || null,
			model.getDataValue('cover_letter_url') || null,
			model.getDataValue('cv_url') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}