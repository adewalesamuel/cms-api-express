import Agencie from "../../models/agencie";
import { IAgencieFactory, IAgencieRepository } from "./interfaces";
import AgencieEntity from "./entity";

export default class AgencieRepository implements IAgencieRepository {

    constructor(private readonly factory: IAgencieFactory) {}

    async getAll(): Promise<AgencieEntity[]> {
        const models = await Agencie.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(AgencieEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Agencie.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const agencies = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [agencies, metaData];
    }
	
	async getById(id: number): Promise<AgencieEntity | null> {
        const model = await Agencie.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(agencie: AgencieEntity): Promise<AgencieEntity> {
        const model: Agencie = this.factory.entityToModel(agencie);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, agencie: AgencieEntity
	): Promise<AgencieEntity> {
        const model = await Agencie.findByPk(id);

        if (!model) return agencie;

        model.set({
            name: agencie.name ?? model.getDataValue('name'),
			banner: agencie.banner ?? model.getDataValue('banner'),
			location: agencie.location ?? model.getDataValue('location'),
			phone: agencie.phone ?? model.getDataValue('phone'),
			has_gab: agencie.has_gab ?? model.getDataValue('has_gab'),
			region_id: agencie.region_id ?? model.getDataValue('region_id'),
			service_ids: agencie.service_ids ?? model.getDataValue('service_ids'),
			is_active: agencie.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<AgencieEntity> {
        const model = await Agencie.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Agencie.build());
    }
}