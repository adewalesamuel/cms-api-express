import productSchema from "../../schemas/product";
import ProductEntity from "./entity";
import { IProductValidator } from "./interfaces";

export default class ProductValidator implements IProductValidator {
    private readonly schema = productSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): ProductEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new ProductEntity(
            null,
            validated.banner ?? null,
			validated.title ?? null,
			validated.description ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}