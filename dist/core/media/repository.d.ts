import { IMediaFactory, IMediaRepository } from "./interfaces";
import MediaEntity from "./entity";
export default class MediaRepository implements IMediaRepository {
    private readonly factory;
    constructor(factory: IMediaFactory);
    getAll(): Promise<MediaEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MediaEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<MediaEntity | null>;
    save(media: MediaEntity): Promise<MediaEntity>;
    update(id: number, media: MediaEntity): Promise<MediaEntity>;
    delete(id: number): Promise<MediaEntity>;
}
//# sourceMappingURL=repository.d.ts.map