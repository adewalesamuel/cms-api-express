"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MenuItemSerializer {
    constructor() { }
    serialize(menuItem) {
        return {
            id: menuItem.id,
            menu_id: menuItem.menu_id,
            label: menuItem.label,
            url: menuItem.url,
            sort_order: menuItem.sort_order,
            is_active: menuItem.is_active,
        };
    }
    serializeMany(menuItems) {
        return menuItems.map(this.serialize);
    }
}
exports.default = MenuItemSerializer;
//# sourceMappingURL=serializer.js.map