import ProductEntity from "./entity";
import { IProductSeriaizer } from "./interfaces";
export default class ProductSerializer implements IProductSeriaizer {
    constructor();
    serialize(product: ProductEntity): Record<string, unknown>;
    serializeMany(products: ProductEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map