"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const page_1 = __importDefault(require("../../models/page"));
class PageRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await page_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await page_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const pages = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [pages, metaData];
    }
    async getById(id) {
        const model = await page_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(page) {
        const model = this.factory.entityToModel(page);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, page) {
        const model = await page_1.default.findByPk(id);
        if (!model)
            return page;
        model.set({
            title: page.title ?? model.getDataValue('title'),
            slug: page.slug ?? model.getDataValue('slug'),
            meta_title: page.meta_title ?? model.getDataValue('meta_title'),
            meta_description: page.meta_description ?? model.getDataValue('meta_description'),
            is_active: page.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await page_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? page_1.default.build());
    }
}
exports.default = PageRepository;
//# sourceMappingURL=repository.js.map