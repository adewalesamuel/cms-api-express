import BlogPostEntity from "./entity";
import { IBlogPostRepository, IBlogPostService } from "./interfaces";
export default class BlogPostService implements IBlogPostService {
    private readonly repository;
    constructor(repository: IBlogPostRepository);
    getAll(): Promise<BlogPostEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(BlogPostEntity[] | Record<string, any>)[]>;
    getAllByUserId(userId: number): Promise<BlogPostEntity[]>;
    getPaginatedByUserId(userId: number, page: number, pageSize: number): Promise<(BlogPostEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<BlogPostEntity>;
    findByUserId(id: number, userId: number): Promise<BlogPostEntity>;
    save(validated: BlogPostEntity): Promise<BlogPostEntity>;
    saveByUserId(validated: BlogPostEntity, userId: number): Promise<BlogPostEntity>;
    update(id: number, validated: BlogPostEntity): Promise<BlogPostEntity>;
    updateByUserId(id: number, validated: BlogPostEntity, userId: number): Promise<BlogPostEntity>;
    delete(id: number): Promise<BlogPostEntity>;
    deleteByUserId(id: number, userId: number): Promise<BlogPostEntity>;
}
//# sourceMappingURL=service.d.ts.map