import Media from "../../models/media";
import MediaEntity from "./entity";
import { IMediaFactory } from "./interfaces";

export default class MediaFactory implements IMediaFactory {

    constructor(){}
    
    entityToModel(media: MediaEntity): Media {
        return Media.build(
            {
                id: media.id,
               	kind:media.kind,
				original_name:media.original_name,
				mime_type:media.mime_type,
				size_in_bytes:media.size_in_bytes,
				url:media.url,
				createdAt: media.createdAt,
                updatedAt: media.updatedAt,
                deletedAt: media.deletedAt,

            }
        )
    }

    modelToEntity(model: Media): MediaEntity {
        return new MediaEntity(
            model.getDataValue('id') || null,
            model.getDataValue('kind') || null,
			model.getDataValue('original_name') || null,
			model.getDataValue('mime_type') || null,
			model.getDataValue('size_in_bytes') || null,
			model.getDataValue('url') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}