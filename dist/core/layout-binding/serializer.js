"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class LayoutBindingSerializer {
    constructor() { }
    serialize(layoutBinding) {
        return {
            id: layoutBinding.id,
            layout_type: layoutBinding.layout_type,
            page_id: layoutBinding.page_id,
            section_ids: layoutBinding.section_ids,
        };
    }
    serializeMany(layoutBindings) {
        return layoutBindings.map(this.serialize);
    }
}
exports.default = LayoutBindingSerializer;
//# sourceMappingURL=serializer.js.map