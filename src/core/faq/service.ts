import { NotFoundException } from "node-http-exceptions";
import FaqEntity from "./entity";
import { IFaqRepository, IFaqService } from "./interfaces";

export default class FaqService implements IFaqService {
    
    constructor(private readonly repository: IFaqRepository) {}

    async getAll(): Promise<FaqEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(FaqEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<FaqEntity> {
        const faq = await this.repository.getById(id);
        if (!faq) {
			throw new NotFoundException(
				'faq not found'
			);
		}
        return faq;
    }
		
	async save(validated:FaqEntity): Promise<FaqEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: FaqEntity
	): Promise<FaqEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<FaqEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}