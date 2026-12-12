import { NotFoundException } from "node-http-exceptions";
import JobOfferEntity from "./entity";
import { IJobOfferRepository, IJobOfferService } from "./interfaces";

export default class JobOfferService implements IJobOfferService {
    
    constructor(private readonly repository: IJobOfferRepository) {}

    async getAll(): Promise<JobOfferEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(JobOfferEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<JobOfferEntity> {
        const jobOffer = await this.repository.getById(id);
        if (!jobOffer) {
			throw new NotFoundException(
				'jobOffer not found'
			);
		}
        return jobOffer;
    }
		
	async save(validated:JobOfferEntity): Promise<JobOfferEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: JobOfferEntity
	): Promise<JobOfferEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<JobOfferEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}