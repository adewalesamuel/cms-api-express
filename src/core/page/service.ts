import { NotFoundException } from "node-http-exceptions";
import PageEntity from "./entity";
import { IPageRepository, IPageService } from "./interfaces";

export default class PageService implements IPageService {
    
    constructor(private readonly repository: IPageRepository) {}

    async getAll(): Promise<PageEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(PageEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<PageEntity> {
        const page = await this.repository.getById(id);
        if (!page) {
			throw new NotFoundException(
				'page not found'
			);
		}
        return page;
    }
		
	async save(validated:PageEntity): Promise<PageEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: PageEntity
	): Promise<PageEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<PageEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}