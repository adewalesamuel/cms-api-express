import Product from "../../models/product";
import { IProductFactory, IProductRepository } from "./interfaces";
import ProductEntity from "./entity";

export default class ProductRepository implements IProductRepository {

    constructor(private readonly factory: IProductFactory) {}

    async getAll(): Promise<ProductEntity[]> {
        const models = await Product.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(ProductEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Product.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const products = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [products, metaData];
    }
	
	async getById(id: number): Promise<ProductEntity | null> {
        const model = await Product.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(product: ProductEntity): Promise<ProductEntity> {
        const model: Product = this.factory.entityToModel(product);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, product: ProductEntity
	): Promise<ProductEntity> {
        const model = await Product.findByPk(id);

        if (!model) return product;

        model.set({
            banner: product.banner ?? model.getDataValue('banner'),
			title: product.title ?? model.getDataValue('title'),
			description: product.description ?? model.getDataValue('description'),
			is_active: product.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<ProductEntity> {
        const model = await Product.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Product.build());
    }
}