import { IBlogCategorieFactory, IBlogCategorieRepository } from "./interfaces";
import BlogCategorieEntity from "./entity";
export default class BlogCategorieRepository implements IBlogCategorieRepository {
    private readonly factory;
    constructor(factory: IBlogCategorieFactory);
    getAll(): Promise<BlogCategorieEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(BlogCategorieEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<BlogCategorieEntity | null>;
    save(blogCategorie: BlogCategorieEntity): Promise<BlogCategorieEntity>;
    update(id: number, blogCategorie: BlogCategorieEntity): Promise<BlogCategorieEntity>;
    delete(id: number): Promise<BlogCategorieEntity>;
}
//# sourceMappingURL=repository.d.ts.map