"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = __importDefault(require("../../models/product"));
class ProductRepository {
    factory;
    constructor(factory) {
        this.factory = factory;
    }
    async getAll() {
        const models = await product_1.default.findAll();
        return models.map(this.factory.modelToEntity);
    }
    async getPaginated(page, pageSize) {
        const { max, ceil } = Math;
        const { count, rows } = await product_1.default.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const products = rows.map(this.factory.modelToEntity);
        const metaData = {
            current_page: page,
            last_page: max(1, ceil(count / pageSize)),
            per_page: pageSize,
            current_length: rows.length,
            total: count,
        };
        return [products, metaData];
    }
    async getById(id) {
        const model = await product_1.default.findByPk(id);
        if (!model)
            return null;
        return this.factory.modelToEntity(model);
    }
    async save(product) {
        const model = this.factory.entityToModel(product);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async update(id, product) {
        const model = await product_1.default.findByPk(id);
        if (!model)
            return product;
        model.set({
            banner: product.banner ?? model.getDataValue('banner'),
            title: product.title ?? model.getDataValue('title'),
            description: product.description ?? model.getDataValue('description'),
            is_active: product.is_active ?? model.getDataValue('is_active'),
        });
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }
    async delete(id) {
        const model = await product_1.default.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? product_1.default.build());
    }
}
exports.default = ProductRepository;
//# sourceMappingURL=repository.js.map