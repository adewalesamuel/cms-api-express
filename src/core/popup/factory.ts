import Popup from "../../models/popup";
import PopupEntity from "./entity";
import { IPopupFactory } from "./interfaces";

export default class PopupFactory implements IPopupFactory {

    constructor(){}
    
    entityToModel(popup: PopupEntity): Popup {
        return Popup.build(
            {
                id: popup.id,
               	page_id:popup.page_id,
				title:popup.title,
				content_type:popup.content_type,
				media_url:popup.media_url,
				link_url:popup.link_url,
				starts_at:popup.starts_at,
				ends_at:popup.ends_at,
				is_active:popup.is_active,
				createdAt: popup.createdAt,
                updatedAt: popup.updatedAt,
                deletedAt: popup.deletedAt,

            }
        )
    }

    modelToEntity(model: Popup): PopupEntity {
        return new PopupEntity(
            model.getDataValue('id') || null,
            model.getDataValue('page_id') || null,
			model.getDataValue('title') || null,
			model.getDataValue('content_type') || null,
			model.getDataValue('media_url') || null,
			model.getDataValue('link_url') || null,
			model.getDataValue('starts_at') || null,
			model.getDataValue('ends_at') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}