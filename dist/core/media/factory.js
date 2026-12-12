"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const media_1 = __importDefault(require("../../models/media"));
const entity_1 = __importDefault(require("./entity"));
class MediaFactory {
    constructor() { }
    entityToModel(media) {
        return media_1.default.build({
            id: media.id,
            kind: media.kind,
            original_name: media.original_name,
            mime_type: media.mime_type,
            size_in_bytes: media.size_in_bytes,
            url: media.url,
            createdAt: media.createdAt,
            updatedAt: media.updatedAt,
            deletedAt: media.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('kind') || null, model.getDataValue('original_name') || null, model.getDataValue('mime_type') || null, model.getDataValue('size_in_bytes') || null, model.getDataValue('url') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = MediaFactory;
//# sourceMappingURL=factory.js.map