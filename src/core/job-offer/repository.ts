import JobOffer from "../../models/job-offer";
import { IJobOfferFactory, IJobOfferRepository } from "./interfaces";
import JobOfferEntity from "./entity";

export default class JobOfferRepository implements IJobOfferRepository {

    constructor(private readonly factory: IJobOfferFactory) {}

    async getAll(): Promise<JobOfferEntity[]> {
        const models = await JobOffer.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(JobOfferEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await JobOffer.findAndCountAll({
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
	
	async getById(id: number): Promise<JobOfferEntity | null> {
        const model = await JobOffer.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(jobOffer: JobOfferEntity): Promise<JobOfferEntity> {
        const model: JobOffer = this.factory.entityToModel(jobOffer);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, jobOffer: JobOfferEntity
	): Promise<JobOfferEntity> {
        const model = await JobOffer.findByPk(id);

        if (!model) return jobOffer;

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

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<JobOfferEntity> {
        const model = await JobOffer.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? JobOffer.build());
    }
}