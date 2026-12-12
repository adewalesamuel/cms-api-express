import { NotFoundException } from "node-http-exceptions";
import SectionEntity from "./entity";
import { ISectionRepository, ISectionService } from "./interfaces";

export default class SectionService implements ISectionService {
    
    constructor(private readonly repository: ISectionRepository) {}

    async getAll(): Promise<SectionEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(SectionEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<SectionEntity> {
        const section = await this.repository.getById(id);
        if (!section) {
			throw new NotFoundException(
				'section not found'
			);
		}
        return section;
    }
		
	async save(validated:SectionEntity): Promise<SectionEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: SectionEntity
	): Promise<SectionEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<SectionEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}