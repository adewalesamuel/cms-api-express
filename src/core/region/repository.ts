import Region from "../../models/region";
import { IRegionFactory, IRegionRepository } from "./interfaces";
import RegionEntity from "./entity";

export default class RegionRepository implements IRegionRepository {

    constructor(private readonly factory: IRegionFactory) {}

    async getAll(): Promise<RegionEntity[]> {
        const models = await Region.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(RegionEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Region.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const regions = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [regions, metaData];
    }
	
	async getById(id: number): Promise<RegionEntity | null> {
        const model = await Region.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(region: RegionEntity): Promise<RegionEntity> {
        const model: Region = this.factory.entityToModel(region);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, region: RegionEntity
	): Promise<RegionEntity> {
        const model = await Region.findByPk(id);

        if (!model) return region;

        model.set({
            name: region.name ?? model.getDataValue('name'),
			is_active: region.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<RegionEntity> {
        const model = await Region.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Region.build());
    }
}