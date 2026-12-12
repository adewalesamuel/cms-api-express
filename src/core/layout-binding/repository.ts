import LayoutBinding from "../../models/layout-binding";
import { ILayoutBindingFactory, ILayoutBindingRepository } from "./interfaces";
import LayoutBindingEntity from "./entity";

export default class LayoutBindingRepository implements ILayoutBindingRepository {

    constructor(private readonly factory: ILayoutBindingFactory) {}

    async getAll(): Promise<LayoutBindingEntity[]> {
        const models = await LayoutBinding.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(LayoutBindingEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await LayoutBinding.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const layoutBindings = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [layoutBindings, metaData];
    }
	
	async getById(id: number): Promise<LayoutBindingEntity | null> {
        const model = await LayoutBinding.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(layoutBinding: LayoutBindingEntity): Promise<LayoutBindingEntity> {
        const model: LayoutBinding = this.factory.entityToModel(layoutBinding);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, layoutBinding: LayoutBindingEntity
	): Promise<LayoutBindingEntity> {
        const model = await LayoutBinding.findByPk(id);

        if (!model) return layoutBinding;

        model.set({
            layout_type: layoutBinding.layout_type ?? model.getDataValue('layout_type'),
			page_id: layoutBinding.page_id ?? model.getDataValue('page_id'),
			section_ids: layoutBinding.section_ids ?? model.getDataValue('section_ids'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<LayoutBindingEntity> {
        const model = await LayoutBinding.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? LayoutBinding.build());
    }
}