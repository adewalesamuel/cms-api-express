import { NotFoundException } from "node-http-exceptions";
import BlogPostEntity from "./entity";
import { IBlogPostRepository, IBlogPostService } from "./interfaces";

export default class BlogPostService implements IBlogPostService {
    
    constructor(private readonly repository: IBlogPostRepository) {}

    async getAll(): Promise<BlogPostEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(BlogPostEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
	

	async getAllByUserId(userId: number): Promise<BlogPostEntity[]> {
        return await this.repository.getAllByUserId(userId);
    }

    async getPaginatedByUserId(
		userId: number,
        page: number, 
		pageSize: number
    ): Promise<(BlogPostEntity[] | Record<string, any>)[]> {
        return (
			await this.repository.getPaginatedByUserId(
				userId, page, pageSize
			)
		);
    }
		
	async findById(id: number): Promise<BlogPostEntity> {
        const blogPost = await this.repository.getById(id);
        if (!blogPost) {
			throw new NotFoundException(
				'blogPost not found'
			);
		}
        return blogPost;
    }
	
	async findByUserId(
		id: number, userId: number
	): Promise<BlogPostEntity> {
        const blogPost = await this.repository.getByUserId(
			id, userId
		);
        if (!blogPost) {
			throw new NotFoundException(
				'blogPost not found'
			);
		}
        return blogPost;
    }
		
	async save(validated:BlogPostEntity): Promise<BlogPostEntity> {
        return await this.repository.save(validated);
    }
		
	async saveByUserId(
		validated:BlogPostEntity, userId: number
	): Promise<BlogPostEntity> {
		validated.user_id = userId;
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: BlogPostEntity
	): Promise<BlogPostEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	
	async updateByUserId(
		id: number, 
		validated: BlogPostEntity, 
		userId: number
	): Promise<BlogPostEntity> {
        await this.findByUserId(id, userId);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<BlogPostEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
		
	async deleteByUserId(
		id: number, userId: number
	): Promise<BlogPostEntity> {
        await this.findByUserId(id, userId);
        return await this.repository.delete(id);
    }
}