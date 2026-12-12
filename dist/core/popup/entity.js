"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PopupEntity {
    id;
    page_id;
    title;
    content_type;
    media_url;
    link_url;
    starts_at;
    ends_at;
    is_active;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, page_id, title, content_type, media_url, link_url, starts_at, ends_at, is_active, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.page_id = page_id;
        this.title = title;
        this.content_type = content_type;
        this.media_url = media_url;
        this.link_url = link_url;
        this.starts_at = starts_at;
        this.ends_at = ends_at;
        this.is_active = is_active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = PopupEntity;
//# sourceMappingURL=entity.js.map