"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class SectionTypeSerializer {
    constructor() { }
    serialize(sectionType) {
        return {
            id: sectionType.id,
            label: sectionType.label,
            code: sectionType.code,
            description: sectionType.description,
            allows_file_upload: sectionType.allows_file_upload,
            upload_profile: sectionType.upload_profile,
            sort_order: sectionType.sort_order,
            is_active: sectionType.is_active,
        };
    }
    serializeMany(sectionTypes) {
        return sectionTypes.map(this.serialize);
    }
}
exports.default = SectionTypeSerializer;
//# sourceMappingURL=serializer.js.map