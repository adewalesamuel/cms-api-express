import MediaEntity from "./entity";
import { IMediaRepository, IMediaService } from "./interfaces";
export default class MediaService implements IMediaService {
    private readonly repository;
    constructor(repository: IMediaRepository);
    getAll(): Promise<MediaEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MediaEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<MediaEntity>;
    save(validated: MediaEntity): Promise<MediaEntity>;
    update(id: number, validated: MediaEntity): Promise<MediaEntity>;
    delete(id: number): Promise<MediaEntity>;
}
//# sourceMappingURL=service.d.ts.map