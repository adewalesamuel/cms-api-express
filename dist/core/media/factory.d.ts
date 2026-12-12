import Media from "../../models/media";
import MediaEntity from "./entity";
import { IMediaFactory } from "./interfaces";
export default class MediaFactory implements IMediaFactory {
    constructor();
    entityToModel(media: MediaEntity): Media;
    modelToEntity(model: Media): MediaEntity;
}
//# sourceMappingURL=factory.d.ts.map