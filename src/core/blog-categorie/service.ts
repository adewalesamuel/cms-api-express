import { NotFoundException } from "node-http-exceptions";
import BlogCategorieEntity from "./entity";
import { IBlogCategorieRepository, IBlogCategorieService } from "./interfaces";

export default class BlogCategorieService implements IBlogCategorieService {
    
    constructor(private readonly repository: IBlogCategorieRepository) {}

    async getAll(): Promise<BlogCategorieEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(BlogCategorieEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<BlogCategorieEntity> {
        const blogCategorie = await this.repository.getById(id);
        if (!blogCategorie) {
			throw new NotFoundException(
				'blogCategorie not found'
			);
		}
        return blogCategorie;
    }
		
	async save(validated:BlogCategorieEntity): Promise<BlogCategorieEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: BlogCategorieEntity
	): Promise<BlogCategorieEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<BlogCategorieEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}