"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class SectionSerializer {
    constructor() { }
    serialize(section) {
        return {
            id: section.id,
            page_id: section.page_id,
            section_type: section.section_type,
            component: section.component,
            title: section.title,
            href: section.href,
            content: section.content,
            sort_order: section.sort_order,
            is_active: section.is_active,
        };
    }
    serializeMany(sections) {
        return sections.map(this.serialize);
    }
}
exports.default = SectionSerializer;
//# sourceMappingURL=serializer.js.map