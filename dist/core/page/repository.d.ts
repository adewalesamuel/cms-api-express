import { IPageFactory, IPageRepository } from "./interfaces";
import PageEntity from "./entity";
export default class PageRepository implements IPageRepository {
    private readonly factory;
    constructor(factory: IPageFactory);
    getAll(): Promise<PageEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PageEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<PageEntity | null>;
    save(page: PageEntity): Promise<PageEntity>;
    update(id: number, page: PageEntity): Promise<PageEntity>;
    delete(id: number): Promise<PageEntity>;
}
//# sourceMappingURL=repository.d.ts.map