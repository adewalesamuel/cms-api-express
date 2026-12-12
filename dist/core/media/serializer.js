"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MediaSerializer {
    constructor() { }
    serialize(media) {
        return {
            id: media.id,
            kind: media.kind,
            original_name: media.original_name,
            mime_type: media.mime_type,
            size_in_bytes: media.size_in_bytes,
            url: media.url,
        };
    }
    serializeMany(medias) {
        return medias.map(this.serialize);
    }
}
exports.default = MediaSerializer;
//# sourceMappingURL=serializer.js.map