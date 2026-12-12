import { NotFoundException } from "node-http-exceptions";
import ProductEntity from "./entity";
import { IProductRepository, IProductService } from "./interfaces";

export default class ProductService implements IProductService {
    
    constructor(private readonly repository: IProductRepository) {}

    async getAll(): Promise<ProductEntity[]> {
        return await this.repository.getAll();
    }

    async getPaginated(
        page: number, pageSize: number
    ): Promise<(ProductEntity[] | Record<string, any>)[]> {
        return await this.repository.getPaginated(page, pageSize);
    }
		
	async findById(id: number): Promise<ProductEntity> {
        const product = await this.repository.getById(id);
        if (!product) {
			throw new NotFoundException(
				'product not found'
			);
		}
        return product;
    }
		
	async save(validated:ProductEntity): Promise<ProductEntity> {
        return await this.repository.save(validated);
    }

	async update(
		id: number, validated: ProductEntity
	): Promise<ProductEntity> {
        await this.findById(id);
        return await this.repository.update(id, validated);
    }
	   
	async delete(id: number): Promise<ProductEntity> {
        await this.findById(id);
        return await this.repository.delete(id);
    }
}