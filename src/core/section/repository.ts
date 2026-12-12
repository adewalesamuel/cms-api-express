import Section from "../../models/section";
import { ISectionFactory, ISectionRepository } from "./interfaces";
import SectionEntity from "./entity";

export default class SectionRepository implements ISectionRepository {

    constructor(private readonly factory: ISectionFactory) {}

    async getAll(): Promise<SectionEntity[]> {
        const models = await Section.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(SectionEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Section.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const sections = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [sections, metaData];
    }
	
	async getById(id: number): Promise<SectionEntity | null> {
        const model = await Section.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(section: SectionEntity): Promise<SectionEntity> {
        const model: Section = this.factory.entityToModel(section);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, section: SectionEntity
	): Promise<SectionEntity> {
        const model = await Section.findByPk(id);

        if (!model) return section;

        model.set({
            page_id: section.page_id ?? model.getDataValue('page_id'),
			section_type: section.section_type ?? model.getDataValue('section_type'),
			component: section.component ?? model.getDataValue('component'),
			title: section.title ?? model.getDataValue('title'),
			href: section.href ?? model.getDataValue('href'),
			content: section.content ?? model.getDataValue('content'),
			sort_order: section.sort_order ?? model.getDataValue('sort_order'),
			is_active: section.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<SectionEntity> {
        const model = await Section.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Section.build());
    }
}