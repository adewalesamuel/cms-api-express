"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const faq_1 = __importDefault(require("../../models/faq"));
const entity_1 = __importDefault(require("./entity"));
class FaqFactory {
    constructor() { }
    entityToModel(faq) {
        return faq_1.default.build({
            id: faq.id,
            question: faq.question,
            answer: faq.answer,
            category: faq.category,
            sort_order: faq.sort_order,
            is_active: faq.is_active,
            createdAt: faq.createdAt,
            updatedAt: faq.updatedAt,
            deletedAt: faq.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('question') || null, model.getDataValue('answer') || null, model.getDataValue('category') || null, model.getDataValue('sort_order') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = FaqFactory;
//# sourceMappingURL=factory.js.map