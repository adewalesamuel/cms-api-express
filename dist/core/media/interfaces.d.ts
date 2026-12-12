import Media from "../../models/media";
import type MediaEntity from "./entity";
export interface IMediaFactory {
    entityToModel(user: MediaEntity): Media;
    modelToEntity(model: Media): MediaEntity;
}
export interface IMediaValidator {
    validate(data: Record<string, unknown>, partial: boolean): MediaEntity;
}
export interface IMediaSeriaizer {
    serialize(media: MediaEntity): Record<string, unknown>;
    serializeMany(medias: MediaEntity[]): Record<string, unknown>[];
}
export interface IMediaRepository {
    getAll(): Promise<MediaEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MediaEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<MediaEntity | null>;
    save(media: MediaEntity): Promise<MediaEntity>;
    update(id: number, media: MediaEntity): Promise<MediaEntity>;
    delete(id: number): Promise<MediaEntity>;
}
export interface IMediaService {
    getAll(): Promise<MediaEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(MediaEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<MediaEntity>;
    save(validated: MediaEntity): Promise<MediaEntity>;
    update(id: number, validated: MediaEntity): Promise<MediaEntity>;
    delete(id: number): Promise<MediaEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map