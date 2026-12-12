import BlogPost from "../../models/blog-post";
import { IBlogPostFactory, IBlogPostRepository } from "./interfaces";
import BlogPostEntity from "./entity";

export default class BlogPostRepository implements IBlogPostRepository {

    constructor(private readonly factory: IBlogPostFactory) {}

    async getAll(): Promise<BlogPostEntity[]> {
        const models = await BlogPost.findAll({include: 'User'});
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(BlogPostEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await BlogPost.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
            include: 'User'
        });
        const blogPosts = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [blogPosts, metaData];
    }

	async getAllByUserId(userId: number): Promise<BlogPostEntity[]> {
        const models = await BlogPost.findAll({
            where: { user_id: userId },
            include: 'User',
		});
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginatedByUserId(
		userId: number,
        page: number, 
        pageSize: number,
    ): Promise<(BlogPostEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await BlogPost.findAndCountAll({
			where: { user_id: userId },
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const blogPosts = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [blogPosts, metaData];
    }
	
	async getById(id: number): Promise<BlogPostEntity | null> {
        const model = await BlogPost.findByPk(
            id, {include: 'User'}
        );
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async getByUserId(
		id: number, userId: number
	): Promise<BlogPostEntity | null> {
        const model = await BlogPost.findOne({
			where: {
				id: id,
				user_id: userId
			}
		});
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(blogPost: BlogPostEntity): Promise<BlogPostEntity> {
        const model: BlogPost = this.factory.entityToModel(blogPost);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, blogPost: BlogPostEntity
	): Promise<BlogPostEntity> {
        const model = await BlogPost.findByPk(id);

        if (!model) return blogPost;

        model.set({
            user_id: blogPost.user_id ?? model.getDataValue('user_id'),
			title: blogPost.title ?? model.getDataValue('title'),
			slug: blogPost.slug ?? model.getDataValue('slug'),
			excerpt: blogPost.excerpt ?? model.getDataValue('excerpt'),
			content: blogPost.content ?? model.getDataValue('content'),
			published_at: blogPost.published_at ?? model.getDataValue('published_at'),
			is_active: blogPost.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<BlogPostEntity> {
        const model = await BlogPost.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? BlogPost.build());
    }
}