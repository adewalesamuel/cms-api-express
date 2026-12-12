import Product from "../../models/product";
import ProductEntity from "./entity";
import { IProductFactory } from "./interfaces";

export default class ProductFactory implements IProductFactory {

    constructor(){}
    
    entityToModel(product: ProductEntity): Product {
        return Product.build(
            {
                id: product.id,
               	banner:product.banner,
				title:product.title,
				description:product.description,
				is_active:product.is_active,
				createdAt: product.createdAt,
                updatedAt: product.updatedAt,
                deletedAt: product.deletedAt,

            }
        )
    }

    modelToEntity(model: Product): ProductEntity {
        return new ProductEntity(
            model.getDataValue('id') || null,
            model.getDataValue('banner') || null,
			model.getDataValue('title') || null,
			model.getDataValue('description') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}