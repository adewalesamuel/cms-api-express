import Menu from "../../models/menu";
import MenuEntity from "./entity";
import { IMenuFactory } from "./interfaces";

export default class MenuFactory implements IMenuFactory {

    constructor(){}
    
    entityToModel(menu: MenuEntity): Menu {
        return Menu.build(
            {
                id: menu.id,
               	label:menu.label,
				slug:menu.slug,
				is_active:menu.is_active,
				createdAt: menu.createdAt,
                updatedAt: menu.updatedAt,
                deletedAt: menu.deletedAt,

            }
        )
    }

    modelToEntity(model: Menu): MenuEntity {
        return new MenuEntity(
            model.getDataValue('id') || null,
            model.getDataValue('label') || null,
			model.getDataValue('slug') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}