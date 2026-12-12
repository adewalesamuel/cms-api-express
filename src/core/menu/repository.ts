import Menu from "../../models/menu";
import { IMenuFactory, IMenuRepository } from "./interfaces";
import MenuEntity from "./entity";

export default class MenuRepository implements IMenuRepository {

    constructor(private readonly factory: IMenuFactory) {}

    async getAll(): Promise<MenuEntity[]> {
        const models = await Menu.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(MenuEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await Menu.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const menus = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [menus, metaData];
    }
	
	async getById(id: number): Promise<MenuEntity | null> {
        const model = await Menu.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(menu: MenuEntity): Promise<MenuEntity> {
        const model: Menu = this.factory.entityToModel(menu);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, menu: MenuEntity
	): Promise<MenuEntity> {
        const model = await Menu.findByPk(id);

        if (!model) return menu;

        model.set({
            label: menu.label ?? model.getDataValue('label'),
			slug: menu.slug ?? model.getDataValue('slug'),
			is_active: menu.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<MenuEntity> {
        const model = await Menu.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? Menu.build());
    }
}