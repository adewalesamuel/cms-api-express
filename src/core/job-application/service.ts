import { NotFoundException } from "node-http-exceptions";
import JobApplicationEntity from "./entity";
import { IJobApplicationRepository, IJobApplicationService } from "./interfaces";

export default class JobApplicationService implements IJobApplicationService {
    
    constructor(private readonly repository: IJobApplicationRepository) {}

    async getAll(): Promise<JobApplicationEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(JobApplicationEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<JobApplicationEntity> {
        const jobApplication = await this.repository.getById(id);
        if (!jobApplication) {
			throw new NotFoundException(
				'jobApplication not found'
			);
		}
        return jobApplication;
    }
		
	async save(validated:JobApplicationEntity): Promise<JobApplicationEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: JobApplicationEntity
	): Promise<JobApplicationEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<JobApplicationEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}