import Page from "../../models/page";
import { IPageFactory, IPageRepository } from "./interfaces";
import PageEntity from "./entity";

export default class PageRepository implements IPageRepository {

    constructor(private readonly factory: IPageFactory) {}

    async getAll(): Promise<PageEntity[]> {
        const models = await Page.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(PageEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Page.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const pages = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [pages, metaData];
    }
	
	async getById(id: number): Promise<PageEntity | null> {
        const model = await Page.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(page: PageEntity): Promise<PageEntity> {
        const model: Page = this.factory.entityToModel(page);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, page: PageEntity
	): Promise<PageEntity> {
        const model = await Page.findByPk(id);

        if (!model) return page;

        model.set({
            title: page.title ?? model.getDataValue('title'),
			slug: page.slug ?? model.getDataValue('slug'),
			meta_title: page.meta_title ?? model.getDataValue('meta_title'),
			meta_description: page.meta_description ?? model.getDataValue('meta_description'),
			is_active: page.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<PageEntity> {
        const model = await Page.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Page.build());
    }
}