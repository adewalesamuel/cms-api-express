import BlogCategorie from "../../models/blog-categorie";
import { IBlogCategorieFactory, IBlogCategorieRepository } from "./interfaces";
import BlogCategorieEntity from "./entity";

export default class BlogCategorieRepository implements IBlogCategorieRepository {

    constructor(private readonly factory: IBlogCategorieFactory) {}

    async getAll(): Promise<BlogCategorieEntity[]> {
        const models = await BlogCategorie.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(BlogCategorieEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await BlogCategorie.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const blogCategories = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [blogCategories, metaData];
    }
	
	async getById(id: number): Promise<BlogCategorieEntity | null> {
        const model = await BlogCategorie.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(blogCategorie: BlogCategorieEntity): Promise<BlogCategorieEntity> {
        const model: BlogCategorie = this.factory.entityToModel(blogCategorie);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, blogCategorie: BlogCategorieEntity
	): Promise<BlogCategorieEntity> {
        const model = await BlogCategorie.findByPk(id);

        if (!model) return blogCategorie;

        model.set({
            slug: blogCategorie.slug ?? model.getDataValue('slug'),
			label: blogCategorie.label ?? model.getDataValue('label'),
			description: blogCategorie.description ?? model.getDataValue('description'),
			is_active: blogCategorie.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<BlogCategorieEntity> {
        const model = await BlogCategorie.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? BlogCategorie.build());
    }
}