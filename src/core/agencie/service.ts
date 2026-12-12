import { NotFoundException } from "node-http-exceptions";
import AgencieEntity from "./entity";
import { IAgencieRepository, IAgencieService } from "./interfaces";

export default class AgencieService implements IAgencieService {
    
    constructor(private readonly repository: IAgencieRepository) {}

    async getAll(): Promise<AgencieEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(AgencieEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<AgencieEntity> {
        const agencie = await this.repository.getById(id);
        if (!agencie) {
			throw new NotFoundException(
				'agencie not found'
			);
		}
        return agencie;
    }
		
	async save(validated:AgencieEntity): Promise<AgencieEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: AgencieEntity
	): Promise<AgencieEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<AgencieEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}