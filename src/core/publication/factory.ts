import Publication from "../../models/publication";
import PublicationEntity from "./entity";
import { IPublicationFactory } from "./interfaces";

export default class PublicationFactory implements IPublicationFactory {

    constructor(){}
    
    entityToModel(publication: PublicationEntity): Publication {
        return Publication.build(
            {
                id: publication.id,
               	image_url:publication.image_url,
				title:publication.title,
				description:publication.description,
				is_active:publication.is_active,
				createdAt: publication.createdAt,
                updatedAt: publication.updatedAt,
                deletedAt: publication.deletedAt,

            }
        )
    }

    modelToEntity(model: Publication): PublicationEntity {
        return new PublicationEntity(
            model.getDataValue('id') || null,
            model.getDataValue('image_url') || null,
			model.getDataValue('title') || null,
			model.getDataValue('description') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}