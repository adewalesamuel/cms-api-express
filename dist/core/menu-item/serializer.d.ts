import MenuItemEntity from "./entity";
import { IMenuItemSeriaizer } from "./interfaces";
export default class MenuItemSerializer implements IMenuItemSeriaizer {
    constructor();
    serialize(menuItem: MenuItemEntity): Record<string, unknown>;
    serializeMany(menuItems: MenuItemEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map