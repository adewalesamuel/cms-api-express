import blogPostImageSchema from "../../schemas/blog-post-image";
import BlogPostImageEntity from "./entity";
import { IBlogPostImageValidator } from "./interfaces";

export default class BlogPostImageValidator implements IBlogPostImageValidator {
    private readonly schema = blogPostImageSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): BlogPostImageEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new BlogPostImageEntity(
            null,
            validated.blog_post_id ?? null,
			validated.author_name ?? null,
			validated.author_email ?? null,
			validated.content ?? null,
			validated.is_approved ?? null,
			null,
            null,
            null
        );
    }
}