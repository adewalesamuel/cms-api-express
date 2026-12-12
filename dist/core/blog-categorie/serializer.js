"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BlogCategorieSerializer {
    constructor() { }
    serialize(blogCategorie) {
        return {
            id: blogCategorie.id,
            slug: blogCategorie.slug,
            label: blogCategorie.label,
            description: blogCategorie.description,
            is_active: blogCategorie.is_active,
        };
    }
    serializeMany(blogCategories) {
        return blogCategories.map(this.serialize);
    }
}
exports.default = BlogCategorieSerializer;
//# sourceMappingURL=serializer.js.map