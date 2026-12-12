import BlogPostImageEntity from "./entity";
import { IBlogPostImageSeriaizer } from "./interfaces";

export default class BlogPostImageSerializer implements IBlogPostImageSeriaizer {
    constructor(){}

    serialize(blogPostImage: BlogPostImageEntity): Record<string, unknown> {
        return {
            id: blogPostImage.id,
			blog_post_id: blogPostImage.blog_post_id,
			author_name: blogPostImage.author_name,
			author_email: blogPostImage.author_email,
			content: blogPostImage.content,
			is_approved: blogPostImage.is_approved,
			
        };
    }

    serializeMany(blogPostImages: BlogPostImageEntity[]): Record<string, unknown>[] {
        return blogPostImages.map(this.serialize);
    }
}