import mediaSchema from "../../schemas/media";
import MediaEntity from "./entity";
import { IMediaValidator } from "./interfaces";

export default class MediaValidator implements IMediaValidator {
    private readonly schema = mediaSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): MediaEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new MediaEntity(
            null,
            validated.kind ?? null,
			validated.original_name ?? null,
			validated.mime_type ?? null,
			validated.size_in_bytes ?? null,
			validated.url ?? null,
			null,
            null,
            null
        );
    }
}