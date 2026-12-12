import PageEntity from "./entity";
import { IPageRepository, IPageService } from "./interfaces";
export default class PageService implements IPageService {
    private readonly repository;
    constructor(repository: IPageRepository);
    getAll(): Promise<PageEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PageEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<PageEntity>;
    save(validated: PageEntity): Promise<PageEntity>;
    update(id: number, validated: PageEntity): Promise<PageEntity>;
    delete(id: number): Promise<PageEntity>;
}
//# sourceMappingURL=service.d.ts.map