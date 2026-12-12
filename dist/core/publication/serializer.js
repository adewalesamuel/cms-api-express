"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PublicationSerializer {
    constructor() { }
    serialize(publication) {
        return {
            id: publication.id,
            image_url: publication.image_url,
            title: publication.title,
            description: publication.description,
            is_active: publication.is_active,
        };
    }
    serializeMany(publications) {
        return publications.map(this.serialize);
    }
}
exports.default = PublicationSerializer;
//# sourceMappingURL=serializer.js.map