import BlogPostImageEntity from "./entity";
import { IBlogPostImageRepository, IBlogPostImageService } from "./interfaces";
export default class BlogPostImageService implements IBlogPostImageService {
    private readonly repository;
    constructor(repository: IBlogPostImageRepository);
    getAll(): Promise<BlogPostImageEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(BlogPostImageEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<BlogPostImageEntity>;
    save(validated: BlogPostImageEntity): Promise<BlogPostImageEntity>;
    update(id: number, validated: BlogPostImageEntity): Promise<BlogPostImageEntity>;
    delete(id: number): Promise<BlogPostImageEntity>;
}
//# sourceMappingURL=service.d.ts.map