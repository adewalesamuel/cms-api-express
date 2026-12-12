import SectionEntity from "./entity";
import { ISectionSeriaizer } from "./interfaces";

export default class SectionSerializer implements ISectionSeriaizer {
    constructor(){}

    serialize(section: SectionEntity): Record<string, unknown> {
        return {
            id: section.id,
			page_id: section.page_id,
			section_type: section.section_type,
			component: section.component,
			title: section.title,
			href: section.href,
			content: section.content,
			sort_order: section.sort_order,
			is_active: section.is_active,
			
        };
    }

    serializeMany(sections: SectionEntity[]): Record<string, unknown>[] {
        return sections.map(this.serialize);
    }
}