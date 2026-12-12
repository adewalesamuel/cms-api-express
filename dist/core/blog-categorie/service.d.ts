import BlogCategorieEntity from "./entity";
import { IBlogCategorieRepository, IBlogCategorieService } from "./interfaces";
export default class BlogCategorieService implements IBlogCategorieService {
    private readonly repository;
    constructor(repository: IBlogCategorieRepository);
    getAll(): Promise<BlogCategorieEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(BlogCategorieEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<BlogCategorieEntity>;
    save(validated: BlogCategorieEntity): Promise<BlogCategorieEntity>;
    update(id: number, validated: BlogCategorieEntity): Promise<BlogCategorieEntity>;
    delete(id: number): Promise<BlogCategorieEntity>;
}
//# sourceMappingURL=service.d.ts.map