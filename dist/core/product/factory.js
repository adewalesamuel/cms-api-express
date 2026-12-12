"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = __importDefault(require("../../models/product"));
const entity_1 = __importDefault(require("./entity"));
class ProductFactory {
    constructor() { }
    entityToModel(product) {
        return product_1.default.build({
            id: product.id,
            banner: product.banner,
            title: product.title,
            description: product.description,
            is_active: product.is_active,
            createdAt: product.createdAt,
            updatedAt: product.updatedAt,
            deletedAt: product.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('banner') || null, model.getDataValue('title') || null, model.getDataValue('description') || null, model.getDataValue('is_active') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = ProductFactory;
//# sourceMappingURL=factory.js.map