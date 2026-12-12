import MenuItem from "../../models/menu-item";
import type MenuItemEntity from "./entity";
export interface IMenuItemFactory {
    entityToModel(user: MenuItemEntity): MenuItem;
    modelToEntity(model: MenuItem): MenuItemEntity;
}
export interface IMenuItemValidator {
    validate(data: Record<string, unknown>, partial: boolean): MenuItemEntity;
}
export interface IMenuItemSeriaizer {
    serialize(menuItem: MenuItemEntity): Record<string, unknown>;
    serializeMany(menuItems: MenuItemEntity[]): Record<string, unknown>[];
}
export interface IMenuItemRepository {
    getAll(): Promise<MenuItemEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MenuItemEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<MenuItemEntity | null>;
    save(menuItem: MenuItemEntity): Promise<MenuItemEntity>;
    update(id: number, menuItem: MenuItemEntity): Promise<MenuItemEntity>;
    delete(id: number): Promise<MenuItemEntity>;
}
export interface IMenuItemService {
    getAll(): Promise<MenuItemEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MenuItemEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<MenuItemEntity>;
    save(validated: MenuItemEntity): Promise<MenuItemEntity>;
    update(id: number, validated: MenuItemEntity): Promise<MenuItemEntity>;
    delete(id: number): Promise<MenuItemEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map