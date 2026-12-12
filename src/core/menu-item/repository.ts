import MenuItem from "../../models/menu-item";
import { IMenuItemFactory, IMenuItemRepository } from "./interfaces";
import MenuItemEntity from "./entity";

export default class MenuItemRepository implements IMenuItemRepository {

    constructor(private readonly factory: IMenuItemFactory) {}

    async getAll(): Promise<MenuItemEntity[]> {
        const models = await MenuItem.findAll();
        return models.map(this.factory.modelToEntity);
    }
    
    async getPaginated(
        page: number, pageSize: number
    ): Promise<(MenuItemEntity[] | Record<string, any>)[]>
    {
        const {max, ceil} = Math;
        const {count, rows} = await MenuItem.findAndCountAll({
            offset: (page - 1) * pageSize,
            limit: pageSize,
        });
        const menuItems = rows.map(this.factory.modelToEntity);
        const metaData = {
			current_page: page,
			last_page: max(1, ceil(count / pageSize)),
			per_page: pageSize,
			current_length: rows.length,
			total: count,
		};

        return [menuItems, metaData];
    }
	
	async getById(id: number): Promise<MenuItemEntity | null> {
        const model = await MenuItem.findByPk(id);
        if (!model) return null;
        return this.factory.modelToEntity(model);
    }
	
	async save(menuItem: MenuItemEntity): Promise<MenuItemEntity> {
        const model: MenuItem = this.factory.entityToModel(menuItem);
        const savedModel = await model.save();
        return this.factory.modelToEntity(savedModel);
    }

    async update(
		id: number, menuItem: MenuItemEntity
	): Promise<MenuItemEntity> {
        const model = await MenuItem.findByPk(id);

        if (!model) return menuItem;

        model.set({
            menu_id: menuItem.menu_id ?? model.getDataValue('menu_id'),
			label: menuItem.label ?? model.getDataValue('label'),
			url: menuItem.url ?? model.getDataValue('url'),
			sort_order: menuItem.sort_order ?? model.getDataValue('sort_order'),
			is_active: menuItem.is_active ?? model.getDataValue('is_active'),
			
        });

        const savedModel = await model.save();

        return this.factory.modelToEntity(savedModel)
    }

    async delete(id: number): Promise<MenuItemEntity> {
        const model = await MenuItem.findByPk(id);
        await model?.destroy();
        return this.factory.modelToEntity(model ?? MenuItem.build());
    }
}