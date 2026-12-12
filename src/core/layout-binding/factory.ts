import LayoutBinding from "../../models/layout-binding";
import LayoutBindingEntity from "./entity";
import { ILayoutBindingFactory } from "./interfaces";

export default class LayoutBindingFactory implements ILayoutBindingFactory {

    constructor(){}
    
    entityToModel(layoutBinding: LayoutBindingEntity): LayoutBinding {
        return LayoutBinding.build(
            {
                id: layoutBinding.id,
               	layout_type:layoutBinding.layout_type,
				page_id:layoutBinding.page_id,
				section_ids:layoutBinding.section_ids,
				createdAt: layoutBinding.createdAt,
                updatedAt: layoutBinding.updatedAt,
                deletedAt: layoutBinding.deletedAt,

            }
        )
    }

    modelToEntity(model: LayoutBinding): LayoutBindingEntity {
        return new LayoutBindingEntity(
            model.getDataValue('id') || null,
            model.getDataValue('layout_type') || null,
			model.getDataValue('page_id') || null,
			model.getDataValue('section_ids') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}