import BlogPostImageEntity from "./entity";
import { IBlogPostImageSeriaizer } from "./interfaces";
export default class BlogPostImageSerializer implements IBlogPostImageSeriaizer {
    constructor();
    serialize(blogPostImage: BlogPostImageEntity): Record<string, unknown>;
    serializeMany(blogPostImages: BlogPostImageEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map