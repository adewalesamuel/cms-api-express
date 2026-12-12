import SectionTypeEntity from "./entity";
import { ISectionTypeSeriaizer } from "./interfaces";

export default class SectionTypeSerializer implements ISectionTypeSeriaizer {
    constructor(){}

    serialize(sectionType: SectionTypeEntity): Record<string, unknown> {
        return {
            id: sectionType.id,
			label: sectionType.label,
			code: sectionType.code,
			description: sectionType.description,
			allows_file_upload: sectionType.allows_file_upload,
			upload_profile: sectionType.upload_profile,
			sort_order: sectionType.sort_order,
			is_active: sectionType.is_active,
			
        };
    }

    serializeMany(sectionTypes: SectionTypeEntity[]): Record<string, unknown>[] {
        return sectionTypes.map(this.serialize);
    }
}