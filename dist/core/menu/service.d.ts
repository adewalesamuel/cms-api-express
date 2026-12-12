import MenuEntity from "./entity";
import { IMenuRepository, IMenuService } from "./interfaces";
export default class MenuService implements IMenuService {
    private readonly repository;
    constructor(repository: IMenuRepository);
    getAll(): Promise<MenuEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MenuEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<MenuEntity>;
    save(validated: MenuEntity): Promise<MenuEntity>;
    update(id: number, validated: MenuEntity): Promise<MenuEntity>;
    delete(id: number): Promise<MenuEntity>;
}
//# sourceMappingURL=service.d.ts.map