import { NotFoundException } from "node-http-exceptions";
import PublicationEntity from "./entity";
import { IPublicationRepository, IPublicationService } from "./interfaces";

export default class PublicationService implements IPublicationService {
    
    constructor(private readonly repository: IPublicationRepository) {}

    async getAll(): Promise<PublicationEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(PublicationEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<PublicationEntity> {
        const publication = await this.repository.getById(id);
        if (!publication) {
			throw new NotFoundException(
				'publication not found'
			);
		}
        return publication;
    }
		
	async save(validated:PublicationEntity): Promise<PublicationEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: PublicationEntity
	): Promise<PublicationEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<PublicationEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}