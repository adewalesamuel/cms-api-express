import { NotFoundException } from "node-http-exceptions";
import BlogPostImageEntity from "./entity";
import { IBlogPostImageRepository, IBlogPostImageService } from "./interfaces";

export default class BlogPostImageService implements IBlogPostImageService {
    
    constructor(private readonly repository: IBlogPostImageRepository) {}

    async getAll(): Promise<BlogPostImageEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(BlogPostImageEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<BlogPostImageEntity> {
        const blogPostImage = await this.repository.getById(id);
        if (!blogPostImage) {
			throw new NotFoundException(
				'blogPostImage not found'
			);
		}
        return blogPostImage;
    }
		
	async save(validated:BlogPostImageEntity): Promise<BlogPostImageEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: BlogPostImageEntity
	): Promise<BlogPostImageEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<BlogPostImageEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}