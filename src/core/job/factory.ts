import Job from "../../models/job";
import JobEntity from "./entity";
import { IJobFactory } from "./interfaces";

export default class JobFactory implements IJobFactory {

    constructor(){}
    
    entityToModel(job: JobEntity): Job {
        return Job.build(
            {
                id: job.id,
               	title:job.title,
				description:job.description,
				is_active:job.is_active,
				createdAt: job.createdAt,
                updatedAt: job.updatedAt,
                deletedAt: job.deletedAt,

            }
        )
    }

    modelToEntity(model: Job): JobEntity {
        return new JobEntity(
            model.getDataValue('id') || null,
            model.getDataValue('title') || null,
			model.getDataValue('description') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}