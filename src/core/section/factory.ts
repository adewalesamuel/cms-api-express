import Section from "../../models/section";
import SectionEntity from "./entity";
import { ISectionFactory } from "./interfaces";

export default class SectionFactory implements ISectionFactory {

    constructor(){}
    
    entityToModel(section: SectionEntity): Section {
        return Section.build(
            {
                id: section.id,
               	page_id:section.page_id,
				section_type:section.section_type,
				component:section.component,
				title:section.title,
				href:section.href,
				content:section.content,
				sort_order:section.sort_order,
				is_active:section.is_active,
				createdAt: section.createdAt,
                updatedAt: section.updatedAt,
                deletedAt: section.deletedAt,

            }
        )
    }

    modelToEntity(model: Section): SectionEntity {
        return new SectionEntity(
            model.getDataValue('id') || null,
            model.getDataValue('page_id') || null,
			model.getDataValue('section_type') || null,
			model.getDataValue('component') || null,
			model.getDataValue('title') || null,
			model.getDataValue('href') || null,
			model.getDataValue('content') || null,
			model.getDataValue('sort_order') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}