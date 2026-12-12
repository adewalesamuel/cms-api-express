"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ProductSerializer {
    constructor() { }
    serialize(product) {
        return {
            id: product.id,
            banner: product.banner,
            title: product.title,
            description: product.description,
            is_active: product.is_active,
        };
    }
    serializeMany(products) {
        return products.map(this.serialize);
    }
}
exports.default = ProductSerializer;
//# sourceMappingURL=serializer.js.map