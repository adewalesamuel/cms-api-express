import blogPostSchema from "../../schemas/blog-post";
import BlogPostEntity from "./entity";
import { IBlogPostValidator } from "./interfaces";

export default class BlogPostValidator implements IBlogPostValidator {
    private readonly schema = blogPostSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): BlogPostEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new BlogPostEntity(
            null,
            validated.user_id ?? null,
			validated.title ?? null,
			validated.slug ?? null,
			validated.excerpt ?? null,
			validated.content ?? null,
			validated.published_at?.toLocaleDateString() || null,
			validated.is_active ?? null,
			null,
            null,
            null,
            null,
        );
    }
}