import Publication from "../../models/publication";
import { IPublicationFactory, IPublicationRepository } from "./interfaces";
import PublicationEntity from "./entity";

export default class PublicationRepository implements IPublicationRepository {

    constructor(private readonly factory: IPublicationFactory) {}

    async getAll(): Promise<PublicationEntity[]> {
        const models = await Publication.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(PublicationEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Publication.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const publications = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [publications, metaData];
    }
	
	async getById(id: number): Promise<PublicationEntity | null> {
        const model = await Publication.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(publication: PublicationEntity): Promise<PublicationEntity> {
        const model: Publication = this.factory.entityToModel(publication);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, publication: PublicationEntity
	): Promise<PublicationEntity> {
        const model = await Publication.findByPk(id);

        if (!model) return publication;

        model.set({
            image_url: publication.image_url ?? model.getDataValue('image_url'),
			title: publication.title ?? model.getDataValue('title'),
			description: publication.description ?? model.getDataValue('description'),
			is_active: publication.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<PublicationEntity> {
        const model = await Publication.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Publication.build());
    }
}