import { NotFoundException } from "node-http-exceptions";
import RegionEntity from "./entity";
import { IRegionRepository, IRegionService } from "./interfaces";

export default class RegionService implements IRegionService {
    
    constructor(private readonly repository: IRegionRepository) {}

    async getAll(): Promise<RegionEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(RegionEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<RegionEntity> {
        const region = await this.repository.getById(id);
        if (!region) {
			throw new NotFoundException(
				'region not found'
			);
		}
        return region;
    }
		
	async save(validated:RegionEntity): Promise<RegionEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: RegionEntity
	): Promise<RegionEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<RegionEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}