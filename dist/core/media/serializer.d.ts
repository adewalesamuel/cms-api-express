import MediaEntity from "./entity";
import { IMediaSeriaizer } from "./interfaces";
export default class MediaSerializer implements IMediaSeriaizer {
    constructor();
    serialize(media: MediaEntity): Record<string, unknown>;
    serializeMany(medias: MediaEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map