import Menu from "../../models/menu";
import type MenuEntity from "./entity";
export interface IMenuFactory {
    entityToModel(user: MenuEntity): Menu;
    modelToEntity(model: Menu): MenuEntity;
}
export interface IMenuValidator {
    validate(data: Record<string, unknown>, partial: boolean): MenuEntity;
}
export interface IMenuSeriaizer {
    serialize(menu: MenuEntity): Record<string, unknown>;
    serializeMany(menus: MenuEntity[]): Record<string, unknown>[];
}
export interface IMenuRepository {
    getAll(): Promise<MenuEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MenuEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<MenuEntity | null>;
    save(menu: MenuEntity): Promise<MenuEntity>;
    update(id: number, menu: MenuEntity): Promise<MenuEntity>;
    delete(id: number): Promise<MenuEntity>;
}
export interface IMenuService {
    getAll(): Promise<MenuEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MenuEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<MenuEntity>;
    save(validated: MenuEntity): Promise<MenuEntity>;
    update(id: number, validated: MenuEntity): Promise<MenuEntity>;
    delete(id: number): Promise<MenuEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map