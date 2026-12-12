"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PopupSerializer {
    constructor() { }
    serialize(popup) {
        return {
            id: popup.id,
            page_id: popup.page_id,
            title: popup.title,
            content_type: popup.content_type,
            media_url: popup.media_url,
            link_url: popup.link_url,
            starts_at: popup.starts_at,
            ends_at: popup.ends_at,
            is_active: popup.is_active,
        };
    }
    serializeMany(popups) {
        return popups.map(this.serialize);
    }
}
exports.default = PopupSerializer;
//# sourceMappingURL=serializer.js.map