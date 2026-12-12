import { NotFoundException } from "node-http-exceptions";
import SectionTypeEntity from "./entity";
import { ISectionTypeRepository, ISectionTypeService } from "./interfaces";

export default class SectionTypeService implements ISectionTypeService {
    
    constructor(private readonly repository: ISectionTypeRepository) {}

    async getAll(): Promise<SectionTypeEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(SectionTypeEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<SectionTypeEntity> {
        const sectionType = await this.repository.getById(id);
        if (!sectionType) {
			throw new NotFoundException(
				'sectionType not found'
			);
		}
        return sectionType;
    }
		
	async save(validated:SectionTypeEntity): Promise<SectionTypeEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: SectionTypeEntity
	): Promise<SectionTypeEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<SectionTypeEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}