import BlogPost from "../../models/blog-post";
import BlogPostEntity from "./entity";
import { IBlogPostFactory } from "./interfaces";
export default class BlogPostFactory implements IBlogPostFactory {
    constructor();
    entityToModel(blogPost: BlogPostEntity): BlogPost;
    modelToEntity(model: BlogPost): BlogPostEntity;
}
//# sourceMappingURL=factory.d.ts.map