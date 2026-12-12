"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const publication_1 = __importDefault(require("../../models/publication"));
const entity_1 = __importDefault(require("./entity"));
class PublicationFactory {
    constructor() { }
    entityToModel(publication) {
        return publication_1.default.build({
            id: publication.id,
            image_url: publication.image_url,
            title: publication.title,
            description: publication.description,
            is_active: publication.is_active,
            createdAt: publication.createdAt,
            updatedAt: publication.updatedAt,
            deletedAt: publication.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('image_url') || null, model.getDataValue('title') || null, model.getDataValue('description') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = PublicationFactory;
//# sourceMappingURL=factory.js.map