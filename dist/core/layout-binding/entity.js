"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class LayoutBindingEntity {
    id;
    layout_type;
    page_id;
    section_ids;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, layout_type, page_id, section_ids, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.layout_type = layout_type;
        this.page_id = page_id;
        this.section_ids = section_ids;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = LayoutBindingEntity;
//# sourceMappingURL=entity.js.map