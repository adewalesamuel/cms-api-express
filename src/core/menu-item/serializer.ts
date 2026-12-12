import MenuItemEntity from "./entity";
import { IMenuItemSeriaizer } from "./interfaces";

export default class MenuItemSerializer implements IMenuItemSeriaizer {
    constructor(){}

    serialize(menuItem: MenuItemEntity): Record<string, unknown> {
        return {
            id: menuItem.id,
			menu_id: menuItem.menu_id,
			label: menuItem.label,
			url: menuItem.url,
			sort_order: menuItem.sort_order,
			is_active: menuItem.is_active,
			
        };
    }

    serializeMany(menuItems: MenuItemEntity[]): Record<string, unknown>[] {
        return menuItems.map(this.serialize);
    }
}