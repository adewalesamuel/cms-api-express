"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PageSerializer {
    constructor() { }
    serialize(page) {
        return {
            id: page.id,
            title: page.title,
            slug: page.slug,
            meta_title: page.meta_title,
            meta_description: page.meta_description,
            is_active: page.is_active,
        };
    }
    serializeMany(pages) {
        return pages.map(this.serialize);
    }
}
exports.default = PageSerializer;
//# sourceMappingURL=serializer.js.map