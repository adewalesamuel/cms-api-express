import { IProductFactory, IProductRepository } from "./interfaces";
import ProductEntity from "./entity";
export default class ProductRepository implements IProductRepository {
    private readonly factory;
    constructor(factory: IProductFactory);
    getAll(): Promise<ProductEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ProductEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<ProductEntity | null>;
    save(product: ProductEntity): Promise<ProductEntity>;
    update(id: number, product: ProductEntity): Promise<ProductEntity>;
    delete(id: number): Promise<ProductEntity>;
}
//# sourceMappingURL=repository.d.ts.map