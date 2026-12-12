import { IMenuFactory, IMenuRepository } from "./interfaces";
import MenuEntity from "./entity";
export default class MenuRepository implements IMenuRepository {
    private readonly factory;
    constructor(factory: IMenuFactory);
    getAll(): Promise<MenuEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MenuEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<MenuEntity | null>;
    save(menu: MenuEntity): Promise<MenuEntity>;
    update(id: number, menu: MenuEntity): Promise<MenuEntity>;
    delete(id: number): Promise<MenuEntity>;
}
//# sourceMappingURL=repository.d.ts.map