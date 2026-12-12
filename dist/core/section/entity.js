"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class SectionEntity {
    id;
    page_id;
    section_type;
    component;
    title;
    href;
    content;
    sort_order;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, page_id, section_type, component, title, href, content, sort_order, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.page_id = page_id;
        this.section_type = section_type;
        this.component = component;
        this.title = title;
        this.href = href;
        this.content = content;
        this.sort_order = sort_order;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = SectionEntity;
//# sourceMappingURL=entity.js.map