import { NotFoundException } from "node-http-exceptions";
import ServiceEntity from "./entity";
import { IServiceRepository, IServiceService } from "./interfaces";

export default class ServiceService implements IServiceService {
    
    constructor(private readonly repository: IServiceRepository) {}

    async getAll(): Promise<ServiceEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(ServiceEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<ServiceEntity> {
        const service = await this.repository.getById(id);
        if (!service) {
			throw new NotFoundException(
				'service not found'
			);
		}
        return service;
    }
		
	async save(validated:ServiceEntity): Promise<ServiceEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: ServiceEntity
	): Promise<ServiceEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<ServiceEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}