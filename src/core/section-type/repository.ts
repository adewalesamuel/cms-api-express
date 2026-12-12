import SectionType from "../../models/section-type";
import { ISectionTypeFactory, ISectionTypeRepository } from "./interfaces";
import SectionTypeEntity from "./entity";

export default class SectionTypeRepository implements ISectionTypeRepository {

    constructor(private readonly factory: ISectionTypeFactory) {}

    async getAll(): Promise<SectionTypeEntity[]> {
        const models = await SectionType.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(SectionTypeEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await SectionType.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const sectionTypes = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [sectionTypes, metaData];
    }
	
	async getById(id: number): Promise<SectionTypeEntity | null> {
        const model = await SectionType.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(sectionType: SectionTypeEntity): Promise<SectionTypeEntity> {
        const model: SectionType = this.factory.entityToModel(sectionType);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, sectionType: SectionTypeEntity
	): Promise<SectionTypeEntity> {
        const model = await SectionType.findByPk(id);

        if (!model) return sectionType;

        model.set({
            label: sectionType.label ?? model.getDataValue('label'),
			code: sectionType.code ?? model.getDataValue('code'),
			description: sectionType.description ?? model.getDataValue('description'),
			allows_file_upload: sectionType.allows_file_upload ?? model.getDataValue('allows_file_upload'),
			upload_profile: sectionType.upload_profile ?? model.getDataValue('upload_profile'),
			sort_order: sectionType.sort_order ?? model.getDataValue('sort_order'),
			is_active: sectionType.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<SectionTypeEntity> {
        const model = await SectionType.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? SectionType.build());
    }
}