import { IMenuItemFactory, IMenuItemRepository } from "./interfaces";
import MenuItemEntity from "./entity";
export default class MenuItemRepository implements IMenuItemRepository {
    private readonly factory;
    constructor(factory: IMenuItemFactory);
    getAll(): Promise<MenuItemEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MenuItemEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<MenuItemEntity | null>;
    save(menuItem: MenuItemEntity): Promise<MenuItemEntity>;
    update(id: number, menuItem: MenuItemEntity): Promise<MenuItemEntity>;
    delete(id: number): Promise<MenuItemEntity>;
}
//# sourceMappingURL=repository.d.ts.map