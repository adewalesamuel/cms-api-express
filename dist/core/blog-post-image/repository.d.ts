import { IBlogPostImageFactory, IBlogPostImageRepository } from "./interfaces";
import BlogPostImageEntity from "./entity";
export default class BlogPostImageRepository implements IBlogPostImageRepository {
    private readonly factory;
    constructor(factory: IBlogPostImageFactory);
    getAll(): Promise<BlogPostImageEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(BlogPostImageEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<BlogPostImageEntity | null>;
    save(blogPostImage: BlogPostImageEntity): Promise<BlogPostImageEntity>;
    update(id: number, blogPostImage: BlogPostImageEntity): Promise<BlogPostImageEntity>;
    delete(id: number): Promise<BlogPostImageEntity>;
}
//# sourceMappingURL=repository.d.ts.map