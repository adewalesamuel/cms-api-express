import BlogPostImage from "../../models/blog-post-image";
import BlogPostImageEntity from "./entity";
import { IBlogPostImageFactory } from "./interfaces";
export default class BlogPostImageFactory implements IBlogPostImageFactory {
    constructor();
    entityToModel(blogPostImage: BlogPostImageEntity): BlogPostImage;
    modelToEntity(model: BlogPostImage): BlogPostImageEntity;
}
//# sourceMappingURL=factory.d.ts.map