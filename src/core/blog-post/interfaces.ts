import BlogPost from "../../models/blog-post"
import type BlogPostEntity from "./entity"

export interface IBlogPostFactory {
    entityToModel(user: BlogPostEntity): BlogPost
    modelToEntity(model: BlogPost): BlogPostEntity
}

export interface IBlogPostValidator {
    validate(
        data: Record<string,unknown>, partial: boolean
    ): BlogPostEntity
}

export interface IBlogPostSeriaizer {
    serialize(blogPost: BlogPostEntity): Record<string,unknown>
    serializeMany(blogPosts: BlogPostEntity[]): Record<string,unknown>[]
}
	
export interface IBlogPostRepository {
    getAll(): Promise<BlogPostEntity[]>

    getPaginated(
        page: number, pageSize: number
    ): Promise<(BlogPostEntity[] | Record<string, any>)[]>
	 
	getAllByUserId(userId: number): Promise<BlogPostEntity[]>

	getPaginatedByUserId(
		userId: number,
        page: number, 
        pageSize: number
    ): Promise<(BlogPostEntity[] | Record<string, any>)[]>
	 
	getById(id: number): Promise<BlogPostEntity | null>
	
	getByUserId(
		id: number, userId: number
	): Promise<BlogPostEntity | null>
	
	save(blogPost: BlogPostEntity): Promise<BlogPostEntity>

	update(id: number, blogPost: BlogPostEntity): Promise<BlogPostEntity>

    delete(id: number): Promise<BlogPostEntity>
}


export interface IBlogPostService {
    getAll(): Promise<BlogPostEntity[]>

    getPaginated(
        page: number, pageSize: number
    ): Promise<(BlogPostEntity[] | Record<string, any>)[]>
		
	getAllByUserId(userId: number): Promise<BlogPostEntity[]>

    getPaginatedByUserId(
		userId: number,
        page: number, 
        pageSize: number
    ): Promise<(BlogPostEntity[] | Record<string, any>)[]>
	
	findById(id: number): Promise<BlogPostEntity>
	
	findByUserId(
		id: number, userId: number
	): Promise<BlogPostEntity>

	save(validated: BlogPostEntity): Promise<BlogPostEntity>
	
	saveByUserId(
		validated: BlogPostEntity, userId: number
	): Promise<BlogPostEntity>

	update(id: number, validated: BlogPostEntity): Promise<BlogPostEntity>
	 
	updateByUserId(
		id: number, 
		validated: BlogPostEntity, 
		userId: number
	): Promise<BlogPostEntity>

	delete(id: number): Promise<BlogPostEntity>
	
	deleteByUserId(id: number, userId: number): Promise<BlogPostEntity>
}