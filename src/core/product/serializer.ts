import ProductEntity from "./entity";
import { IProductSeriaizer } from "./interfaces";

export default class ProductSerializer implements IProductSeriaizer {
    constructor(){}

    serialize(product: ProductEntity): Record<string, unknown> {
        return {
            id: product.id,
			banner: product.banner,
			title: product.title,
			description: product.description,
			is_active: product.is_active,
			
        };
    }

    serializeMany(products: ProductEntity[]): Record<string, unknown>[] {
        return products.map(this.serialize);
    }
}