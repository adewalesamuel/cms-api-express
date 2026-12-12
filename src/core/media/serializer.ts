import MediaEntity from "./entity";
import { IMediaSeriaizer } from "./interfaces";

export default class MediaSerializer implements IMediaSeriaizer {
    constructor(){}

    serialize(media: MediaEntity): Record<string, unknown> {
        return {
            id: media.id,
			kind: media.kind,
			original_name: media.original_name,
			mime_type: media.mime_type,
			size_in_bytes: media.size_in_bytes,
			url: media.url,
			
        };
    }

    serializeMany(medias: MediaEntity[]): Record<string, unknown>[] {
        return medias.map(this.serialize);
    }
}