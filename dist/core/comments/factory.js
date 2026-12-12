"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const comments_1 = __importDefault(require("../../models/comments"));
const entity_1 = __importDefault(require("./entity"));
class CommentsFactory {
    constructor() { }
    entityToModel(comments) {
        return comments_1.default.build({
            id: comments.id,
            author_name: comments.author_name,
            author_email: comments.author_email,
            content: comments.content,
            createdAt: comments.createdAt,
            updatedAt: comments.updatedAt,
            deletedAt: comments.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('author_name') || null, model.getDataValue('author_email') || null, model.getDataValue('content') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = CommentsFactory;
//# sourceMappingURL=factory.js.map