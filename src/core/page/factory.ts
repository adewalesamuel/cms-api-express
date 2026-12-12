import Page from "../../models/page";
import PageEntity from "./entity";
import { IPageFactory } from "./interfaces";

export default class PageFactory implements IPageFactory {

    constructor(){}
    
    entityToModel(page: PageEntity): Page {
        return Page.build(
            {
                id: page.id,
               	title:page.title,
				slug:page.slug,
				meta_title:page.meta_title,
				meta_description:page.meta_description,
				is_active:page.is_active,
				createdAt: page.createdAt,
                updatedAt: page.updatedAt,
                deletedAt: page.deletedAt,

            }
        )
    }

    modelToEntity(model: Page): PageEntity {
        return new PageEntity(
            model.getDataValue('id') || null,
            model.getDataValue('title') || null,
			model.getDataValue('slug') || null,
			model.getDataValue('meta_title') || null,
			model.getDataValue('meta_description') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}