import PopupEntity from "./entity";
import { IPopupSeriaizer } from "./interfaces";

export default class PopupSerializer implements IPopupSeriaizer {
    constructor(){}

    serialize(popup: PopupEntity): Record<string, unknown> {
        return {
            id: popup.id,
			page_id: popup.page_id,
			title: popup.title,
			content_type: popup.content_type,
			media_url: popup.media_url,
			link_url: popup.link_url,
			starts_at: popup.starts_at,
			ends_at: popup.ends_at,
			is_active: popup.is_active,
			
        };
    }

    serializeMany(popups: PopupEntity[]): Record<string, unknown>[] {
        return popups.map(this.serialize);
    }
}