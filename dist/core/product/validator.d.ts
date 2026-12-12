import ProductEntity from "./entity";
import { IProductValidator } from "./interfaces";
export default class ProductValidator implements IProductValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): ProductEntity;
}
//# sourceMappingURL=validator.d.ts.map