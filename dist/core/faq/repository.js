"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const faq_1 = __importDefault(require("../../models/faq"));
class FaqRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await faq_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await faq_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const faqs = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [faqs, metaData];
    }
    async getById(id) {
        const model = await faq_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(faq) {
        const model = this.factory.entityToModel(faq);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, faq) {
        const model = await faq_1.default.findByPk(id);
        if (!model)
            return faq;
        model.set({
            question: faq.question ?? model.getDataValue('question'),
            answer: faq.answer ?? model.getDataValue('answer'),
            category: faq.category ?? model.getDataValue('category'),
            sort_order: faq.sort_order ?? model.getDataValue('sort_order'),
            is_active: faq.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await faq_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? faq_1.default.build());
    }
}
exports.default = FaqRepository;
//# sourceMappingURL=repository.js.map