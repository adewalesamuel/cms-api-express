import BlogPostImage from "../../models/blog-post-image";
import type BlogPostImageEntity from "./entity";
export interface IBlogPostImageFactory {
    entityToModel(user: BlogPostImageEntity): BlogPostImage;
    modelToEntity(model: BlogPostImage): BlogPostImageEntity;
}
export interface IBlogPostImageValidator {
    validate(data: Record<string, unknown>, partial: boolean): BlogPostImageEntity;
}
export interface IBlogPostImageSeriaizer {
    serialize(blogPostImage: BlogPostImageEntity): Record<string, unknown>;
    serializeMany(blogPostImages: BlogPostImageEntity[]): Record<string, unknown>[];
}
export interface IBlogPostImageRepository {
    getAll(): Promise<BlogPostImageEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(BlogPostImageEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<BlogPostImageEntity | null>;
    save(blogPostImage: BlogPostImageEntity): Promise<BlogPostImageEntity>;
    update(id: number, blogPostImage: BlogPostImageEntity): Promise<BlogPostImageEntity>;
    delete(id: number): Promise<BlogPostImageEntity>;
}
export interface IBlogPostImageService {
    getAll(): Promise<BlogPostImageEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(BlogPostImageEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<BlogPostImageEntity>;
    save(validated: BlogPostImageEntity): Promise<BlogPostImageEntity>;
    update(id: number, validated: BlogPostImageEntity): Promise<BlogPostImageEntity>;
    delete(id: number): Promise<BlogPostImageEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map