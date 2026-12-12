import ProductEntity from "./entity";
import { IProductRepository, IProductService } from "./interfaces";
export default class ProductService implements IProductService {
    private readonly repository;
    constructor(repository: IProductRepository);
    getAll(): Promise<ProductEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ProductEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<ProductEntity>;
    save(validated: ProductEntity): Promise<ProductEntity>;
    update(id: number, validated: ProductEntity): Promise<ProductEntity>;
    delete(id: number): Promise<ProductEntity>;
}
//# sourceMappingURL=service.d.ts.map