import JobApplication from "../../models/job-application";
import { IJobApplicationFactory, IJobApplicationRepository } from "./interfaces";
import JobApplicationEntity from "./entity";

export default class JobApplicationRepository implements IJobApplicationRepository {

    constructor(private readonly factory: IJobApplicationFactory) {}

    async getAll(): Promise<JobApplicationEntity[]> {
        const models = await JobApplication.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(JobApplicationEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await JobApplication.findAndCountAll({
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
	
	async getById(id: number): Promise<JobApplicationEntity | null> {
        const model = await JobApplication.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(jobApplication: JobApplicationEntity): Promise<JobApplicationEntity> {
        const model: JobApplication = this.factory.entityToModel(jobApplication);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, jobApplication: JobApplicationEntity
	): Promise<JobApplicationEntity> {
        const model = await JobApplication.findByPk(id);

        if (!model) return jobApplication;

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

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<JobApplicationEntity> {
        const model = await JobApplication.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? JobApplication.build());
    }
}