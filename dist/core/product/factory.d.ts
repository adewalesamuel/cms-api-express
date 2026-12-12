import Product from "../../models/product";
import ProductEntity from "./entity";
import { IProductFactory } from "./interfaces";
export default class ProductFactory implements IProductFactory {
    constructor();
    entityToModel(product: ProductEntity): Product;
    modelToEntity(model: Product): ProductEntity;
}
//# sourceMappingURL=factory.d.ts.map