import Product from "../../models/product";
import type ProductEntity from "./entity";
export interface IProductFactory {
    entityToModel(user: ProductEntity): Product;
    modelToEntity(model: Product): ProductEntity;
}
export interface IProductValidator {
    validate(data: Record<string, unknown>, partial: boolean): ProductEntity;
}
export interface IProductSeriaizer {
    serialize(product: ProductEntity): Record<string, unknown>;
    serializeMany(products: ProductEntity[]): Record<string, unknown>[];
}
export interface IProductRepository {
    getAll(): Promise<ProductEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ProductEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<ProductEntity | null>;
    save(product: ProductEntity): Promise<ProductEntity>;
    update(id: number, product: ProductEntity): Promise<ProductEntity>;
    delete(id: number): Promise<ProductEntity>;
}
export interface IProductService {
    getAll(): Promise<ProductEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ProductEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<ProductEntity>;
    save(validated: ProductEntity): Promise<ProductEntity>;
    update(id: number, validated: ProductEntity): Promise<ProductEntity>;
    delete(id: number): Promise<ProductEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map