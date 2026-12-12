import Page from "../../models/page";
import type PageEntity from "./entity";
export interface IPageFactory {
    entityToModel(user: PageEntity): Page;
    modelToEntity(model: Page): PageEntity;
}
export interface IPageValidator {
    validate(data: Record<string, unknown>, partial: boolean): PageEntity;
}
export interface IPageSeriaizer {
    serialize(page: PageEntity): Record<string, unknown>;
    serializeMany(pages: PageEntity[]): Record<string, unknown>[];
}
export interface IPageRepository {
    getAll(): Promise<PageEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PageEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<PageEntity | null>;
    save(page: PageEntity): Promise<PageEntity>;
    update(id: number, page: PageEntity): Promise<PageEntity>;
    delete(id: number): Promise<PageEntity>;
}
export interface IPageService {
    getAll(): Promise<PageEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PageEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<PageEntity>;
    save(validated: PageEntity): Promise<PageEntity>;
    update(id: number, validated: PageEntity): Promise<PageEntity>;
    delete(id: number): Promise<PageEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map