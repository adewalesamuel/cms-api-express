import MenuItemEntity from "./entity";
import { IMenuItemRepository, IMenuItemService } from "./interfaces";
export default class MenuItemService implements IMenuItemService {
    private readonly repository;
    constructor(repository: IMenuItemRepository);
    getAll(): Promise<MenuItemEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MenuItemEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<MenuItemEntity>;
    save(validated: MenuItemEntity): Promise<MenuItemEntity>;
    update(id: number, validated: MenuItemEntity): Promise<MenuItemEntity>;
    delete(id: number): Promise<MenuItemEntity>;
}
//# sourceMappingURL=service.d.ts.map