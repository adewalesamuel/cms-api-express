import BlogPost from "../../models/blog-post";
import BlogPostEntity from "./entity";
import { IBlogPostFactory } from "./interfaces";

export default class BlogPostFactory implements IBlogPostFactory {

    constructor(){}
    
    entityToModel(blogPost: BlogPostEntity): BlogPost {
        return BlogPost.build(
            {
                id: blogPost.id,
               	user_id:blogPost.user_id,
				title:blogPost.title,
				slug:blogPost.slug,
				excerpt:blogPost.excerpt,
				content:blogPost.content,
				published_at:blogPost.published_at,
				is_active:blogPost.is_active,
				createdAt: blogPost.createdAt,
                updatedAt: blogPost.updatedAt,
                deletedAt: blogPost.deletedAt,

            }
        )
    }

    modelToEntity(model: BlogPost): BlogPostEntity {
        return new BlogPostEntity(
            model.getDataValue('id') || null,
            model.getDataValue('user_id') || null,
			model.getDataValue('title') || null,
			model.getDataValue('slug') || null,
			model.getDataValue('excerpt') || null,
			model.getDataValue('content') || null,
			model.getDataValue('published_at') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
            model.getDataValue('User') || null
        )
    }
}