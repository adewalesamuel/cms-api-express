import MenuItem from "../../models/menu-item";
import MenuItemEntity from "./entity";
import { IMenuItemFactory } from "./interfaces";

export default class MenuItemFactory implements IMenuItemFactory {

    constructor(){}
    
    entityToModel(menuItem: MenuItemEntity): MenuItem {
        return MenuItem.build(
            {
                id: menuItem.id,
               	menu_id:menuItem.menu_id,
				label:menuItem.label,
				url:menuItem.url,
				sort_order:menuItem.sort_order,
				is_active:menuItem.is_active,
				createdAt: menuItem.createdAt,
                updatedAt: menuItem.updatedAt,
                deletedAt: menuItem.deletedAt,

            }
        )
    }

    modelToEntity(model: MenuItem): MenuItemEntity {
        return new MenuItemEntity(
            model.getDataValue('id') || null,
            model.getDataValue('menu_id') || null,
			model.getDataValue('label') || null,
			model.getDataValue('url') || null,
			model.getDataValue('sort_order') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}