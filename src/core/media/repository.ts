import Media from "../../models/media";
import { IMediaFactory, IMediaRepository } from "./interfaces";
import MediaEntity from "./entity";

export default class MediaRepository implements IMediaRepository {

    constructor(private readonly factory: IMediaFactory) {}

    async getAll(): Promise<MediaEntity[]> {
        const models = await Media.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(MediaEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Media.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const medias = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [medias, metaData];
    }
	
	async getById(id: number): Promise<MediaEntity | null> {
        const model = await Media.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(media: MediaEntity): Promise<MediaEntity> {
        const model: Media = this.factory.entityToModel(media);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, media: MediaEntity
	): Promise<MediaEntity> {
        const model = await Media.findByPk(id);

        if (!model) return media;

        model.set({
            kind: media.kind ?? model.getDataValue('kind'),
			original_name: media.original_name ?? model.getDataValue('original_name'),
			mime_type: media.mime_type ?? model.getDataValue('mime_type'),
			size_in_bytes: media.size_in_bytes ?? model.getDataValue('size_in_bytes'),
			url: media.url ?? model.getDataValue('url'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<MediaEntity> {
        const model = await Media.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Media.build());
    }
}