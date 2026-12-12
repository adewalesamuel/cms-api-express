"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MediaEntity {
    id;
    kind;
    original_name;
    mime_type;
    size_in_bytes;
    url;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, kind, original_name, mime_type, size_in_bytes, url, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.kind = kind;
        this.original_name = original_name;
        this.mime_type = mime_type;
        this.size_in_bytes = size_in_bytes;
        this.url = url;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = MediaEntity;
//# sourceMappingURL=entity.js.map