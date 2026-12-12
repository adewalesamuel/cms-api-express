import PageEntity from "./entity";
import { IPageSeriaizer } from "./interfaces";

export default class PageSerializer implements IPageSeriaizer {
    constructor(){}

    serialize(page: PageEntity): Record<string, unknown> {
        return {
            id: page.id,
			title: page.title,
			slug: page.slug,
			meta_title: page.meta_title,
			meta_description: page.meta_description,
			is_active: page.is_active,
			
        };
    }

    serializeMany(pages: PageEntity[]): Record<string, unknown>[] {
        return pages.map(this.serialize);
    }
}