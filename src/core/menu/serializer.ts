import MenuEntity from "./entity";
import { IMenuSeriaizer } from "./interfaces";

export default class MenuSerializer implements IMenuSeriaizer {
    constructor(){}

    serialize(menu: MenuEntity): Record<string, unknown> {
        return {
            id: menu.id,
			label: menu.label,
			slug: menu.slug,
			is_active: menu.is_active,
			
        };
    }

    serializeMany(menus: MenuEntity[]): Record<string, unknown>[] {
        return menus.map(this.serialize);
    }
}