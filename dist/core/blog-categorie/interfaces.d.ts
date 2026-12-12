import BlogCategorie from "../../models/blog-categorie";
import type BlogCategorieEntity from "./entity";
export interface IBlogCategorieFactory {
    entityToModel(user: BlogCategorieEntity): BlogCategorie;
    modelToEntity(model: BlogCategorie): BlogCategorieEntity;
}
export interface IBlogCategorieValidator {
    validate(data: Record<string, unknown>, partial: boolean): BlogCategorieEntity;
}
export interface IBlogCategorieSeriaizer {
    serialize(blogCategorie: BlogCategorieEntity): Record<string, unknown>;
    serializeMany(blogCategories: BlogCategorieEntity[]): Record<string, unknown>[];
}
export interface IBlogCategorieRepository {
    getAll(): Promise<BlogCategorieEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(BlogCategorieEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<BlogCategorieEntity | null>;
    save(blogCategorie: BlogCategorieEntity): Promise<BlogCategorieEntity>;
    update(id: number, blogCategorie: BlogCategorieEntity): Promise<BlogCategorieEntity>;
    delete(id: number): Promise<BlogCategorieEntity>;
}
export interface IBlogCategorieService {
    getAll(): Promise<BlogCategorieEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(BlogCategorieEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<BlogCategorieEntity>;
    save(validated: BlogCategorieEntity): Promise<BlogCategorieEntity>;
    update(id: number, validated: BlogCategorieEntity): Promise<BlogCategorieEntity>;
    delete(id: number): Promise<BlogCategorieEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map