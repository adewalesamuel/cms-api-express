import { IBlogPostFactory, IBlogPostRepository } from "./interfaces";
import BlogPostEntity from "./entity";
export default class BlogPostRepository implements IBlogPostRepository {
    private readonly factory;
    constructor(factory: IBlogPostFactory);
    getAll(): Promise<BlogPostEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(BlogPostEntity[] | Record<string, any>)[]>;
    getAllByUserId(userId: number): Promise<BlogPostEntity[]>;
    getPaginatedByUserId(userId: number, page: number, pageSize: number): Promise<(BlogPostEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<BlogPostEntity | null>;
    getByUserId(id: number, userId: number): Promise<BlogPostEntity | null>;
    save(blogPost: BlogPostEntity): Promise<BlogPostEntity>;
    update(id: number, blogPost: BlogPostEntity): Promise<BlogPostEntity>;
    delete(id: number): Promise<BlogPostEntity>;
}
//# sourceMappingURL=repository.d.ts.map