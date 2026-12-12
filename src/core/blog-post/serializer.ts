import UserEntity from "../user/entity";
import BlogPostEntity from "./entity";
import { IBlogPostSeriaizer } from "./interfaces";

export default class BlogPostSerializer implements IBlogPostSeriaizer {
    constructor(){}

    serialize(blogPost: BlogPostEntity): Record<string, unknown> {

        return {
            id: blogPost.id,
			user_id: blogPost.user_id,
			title: blogPost.title,
			slug: blogPost.slug,
			excerpt: blogPost.excerpt,
			content: blogPost.content,
			published_at: blogPost.published_at,
			is_active: blogPost.is_active,
            user: !blogPost.user ? null : {
                id: blogPost.user.id,
                first_name: blogPost.user.first_name,
                last_name: blogPost.user.last_name,
                email: blogPost.user.email
            } as UserEntity
			
        };
    }

    serializeMany(blogPosts: BlogPostEntity[]): Record<string, unknown>[] {
        return blogPosts.map(this.serialize);
    }
}