import { NotFoundException } from "node-http-exceptions";
import JobEntity from "./entity";
import { IJobRepository, IJobService } from "./interfaces";

export default class JobService implements IJobService {
    
    constructor(private readonly repository: IJobRepository) {}

    async getAll(): Promise<JobEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(JobEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<JobEntity> {
        const job = await this.repository.getById(id);
        if (!job) {
			throw new NotFoundException(
				'job not found'
			);
		}
        return job;
    }
		
	async save(validated:JobEntity): Promise<JobEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: JobEntity
	): Promise<JobEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<JobEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}