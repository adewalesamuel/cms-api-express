"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class SectionTypeEntity {
    id;
    label;
    code;
    description;
    allows_file_upload;
    upload_profile;
    sort_order;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, label, code, description, allows_file_upload, upload_profile, sort_order, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.label = label;
        this.code = code;
        this.description = description;
        this.allows_file_upload = allows_file_upload;
        this.upload_profile = upload_profile;
        this.sort_order = sort_order;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = SectionTypeEntity;
//# sourceMappingURL=entity.js.map