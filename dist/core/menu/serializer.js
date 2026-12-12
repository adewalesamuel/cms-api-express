"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MenuSerializer {
    constructor() { }
    serialize(menu) {
        return {
            id: menu.id,
            label: menu.label,
            slug: menu.slug,
            is_active: menu.is_active,
        };
    }
    serializeMany(menus) {
        return menus.map(this.serialize);
    }
}
exports.default = MenuSerializer;
//# sourceMappingURL=serializer.js.map