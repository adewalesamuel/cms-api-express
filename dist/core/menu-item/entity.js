"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MenuItemEntity {
    id;
    menu_id;
    label;
    url;
    sort_order;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, menu_id, label, url, sort_order, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.menu_id = menu_id;
        this.label = label;
        this.url = url;
        this.sort_order = sort_order;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = MenuItemEntity;
//# sourceMappingURL=entity.js.map