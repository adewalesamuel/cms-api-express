import BlogPostImage from "../../models/blog-post-image";
import BlogPostImageEntity from "./entity";
import { IBlogPostImageFactory } from "./interfaces";

export default class BlogPostImageFactory implements IBlogPostImageFactory {

    constructor(){}
    
    entityToModel(blogPostImage: BlogPostImageEntity): BlogPostImage {
        return BlogPostImage.build(
            {
                id: blogPostImage.id,
               	blog_post_id:blogPostImage.blog_post_id,
				author_name:blogPostImage.author_name,
				author_email:blogPostImage.author_email,
				content:blogPostImage.content,
				is_approved:blogPostImage.is_approved,
				createdAt: blogPostImage.createdAt,
                updatedAt: blogPostImage.updatedAt,
                deletedAt: blogPostImage.deletedAt,

            }
        )
    }

    modelToEntity(model: BlogPostImage): BlogPostImageEntity {
        return new BlogPostImageEntity(
            model.getDataValue('id') || null,
            model.getDataValue('blog_post_id') || null,
			model.getDataValue('author_name') || null,
			model.getDataValue('author_email') || null,
			model.getDataValue('content') || null,
			model.getDataValue('is_approved') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}