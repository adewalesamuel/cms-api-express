import Job from "../../models/job";
import { IJobFactory, IJobRepository } from "./interfaces";
import JobEntity from "./entity";

export default class JobRepository implements IJobRepository {

    constructor(private readonly factory: IJobFactory) {}

    async getAll(): Promise<JobEntity[]> {
        const models = await Job.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(JobEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Job.findAndCountAll({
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
	
	async getById(id: number): Promise<JobEntity | null> {
        const model = await Job.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(job: JobEntity): Promise<JobEntity> {
        const model: Job = this.factory.entityToModel(job);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, job: JobEntity
	): Promise<JobEntity> {
        const model = await Job.findByPk(id);

        if (!model) return job;

        model.set({
            title: job.title ?? model.getDataValue('title'),
			description: job.description ?? model.getDataValue('description'),
			is_active: job.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<JobEntity> {
        const model = await Job.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Job.build());
    }
}