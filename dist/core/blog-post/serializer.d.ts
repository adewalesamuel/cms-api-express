import BlogPostEntity from "./entity";
import { IBlogPostSeriaizer } from "./interfaces";
export default class BlogPostSerializer implements IBlogPostSeriaizer {
    constructor();
    serialize(blogPost: BlogPostEntity): Record<string, unknown>;
    serializeMany(blogPosts: BlogPostEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map