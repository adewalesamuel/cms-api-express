import popupSchema from "../../schemas/popup";
import PopupEntity from "./entity";
import { IPopupValidator } from "./interfaces";

export default class PopupValidator implements IPopupValidator {
    private readonly schema = popupSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): PopupEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new PopupEntity(
            null,
            validated.page_id ?? null,
			validated.title ?? null,
			validated.content_type ?? null,
			validated.media_url ?? null,
			validated.link_url ?? null,
			validated.starts_at?.toLocaleDateString() || null,
			validated.ends_at?.toLocaleDateString() || null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}