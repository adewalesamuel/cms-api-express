import SectionType from "../../models/section-type";
import SectionTypeEntity from "./entity";
import { ISectionTypeFactory } from "./interfaces";

export default class SectionTypeFactory implements ISectionTypeFactory {

    constructor(){}
    
    entityToModel(sectionType: SectionTypeEntity): SectionType {
        return SectionType.build(
            {
                id: sectionType.id,
               	label:sectionType.label,
				code:sectionType.code,
				description:sectionType.description,
				allows_file_upload:sectionType.allows_file_upload,
				upload_profile:sectionType.upload_profile,
				sort_order:sectionType.sort_order,
				is_active:sectionType.is_active,
				createdAt: sectionType.createdAt,
                updatedAt: sectionType.updatedAt,
                deletedAt: sectionType.deletedAt,

            }
        )
    }

    modelToEntity(model: SectionType): SectionTypeEntity {
        return new SectionTypeEntity(
            model.getDataValue('id') || null,
            model.getDataValue('label') || null,
			model.getDataValue('code') || null,
			model.getDataValue('description') || null,
			model.getDataValue('allows_file_upload') || null,
			model.getDataValue('upload_profile') || null,
			model.getDataValue('sort_order') || null,
			model.getDataValue('is_active') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}