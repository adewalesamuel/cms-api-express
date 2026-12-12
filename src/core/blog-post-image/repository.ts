import BlogPostImage from "../../models/blog-post-image";
import { IBlogPostImageFactory, IBlogPostImageRepository } from "./interfaces";
import BlogPostImageEntity from "./entity";

export default class BlogPostImageRepository implements IBlogPostImageRepository {

    constructor(private readonly factory: IBlogPostImageFactory) {}

    async getAll(): Promise<BlogPostImageEntity[]> {
        const models = await BlogPostImage.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(BlogPostImageEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await BlogPostImage.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const blogPostImages = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [blogPostImages, metaData];
    }
	
	async getById(id: number): Promise<BlogPostImageEntity | null> {
        const model = await BlogPostImage.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(blogPostImage: BlogPostImageEntity): Promise<BlogPostImageEntity> {
        const model: BlogPostImage = this.factory.entityToModel(blogPostImage);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, blogPostImage: BlogPostImageEntity
	): Promise<BlogPostImageEntity> {
        const model = await BlogPostImage.findByPk(id);

        if (!model) return blogPostImage;

        model.set({
            blog_post_id: blogPostImage.blog_post_id ?? model.getDataValue('blog_post_id'),
			author_name: blogPostImage.author_name ?? model.getDataValue('author_name'),
			author_email: blogPostImage.author_email ?? model.getDataValue('author_email'),
			content: blogPostImage.content ?? model.getDataValue('content'),
			is_approved: blogPostImage.is_approved ?? model.getDataValue('is_approved'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<BlogPostImageEntity> {
        const model = await BlogPostImage.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? BlogPostImage.build());
    }
}