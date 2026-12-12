import BlogCategorie from "../../models/blog-categorie";
import BlogCategorieEntity from "./entity";
import { IBlogCategorieFactory } from "./interfaces";

export default class BlogCategorieFactory implements IBlogCategorieFactory {

    constructor(){}
    
    entityToModel(blogCategorie: BlogCategorieEntity): BlogCategorie {
        return BlogCategorie.build(
            {
                id: blogCategorie.id,
               	slug:blogCategorie.slug,
				label:blogCategorie.label,
				description:blogCategorie.description,
				is_active:blogCategorie.is_active,
				createdAt: blogCategorie.createdAt,
                updatedAt: blogCategorie.updatedAt,
                deletedAt: blogCategorie.deletedAt,

            }
        )
    }

    modelToEntity(model: BlogCategorie): BlogCategorieEntity {
        return new BlogCategorieEntity(
            model.getDataValue('id') || null,
            model.getDataValue('slug') || null,
			model.getDataValue('label') || null,
			model.getDataValue('description') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}