import BlogCategorieEntity from "./entity";
import { IBlogCategorieSeriaizer } from "./interfaces";

export default class BlogCategorieSerializer implements IBlogCategorieSeriaizer {
    constructor(){}

    serialize(blogCategorie: BlogCategorieEntity): Record<string, unknown> {
        return {
            id: blogCategorie.id,
			slug: blogCategorie.slug,
			label: blogCategorie.label,
			description: blogCategorie.description,
			is_active: blogCategorie.is_active,
			
        };
    }

    serializeMany(blogCategories: BlogCategorieEntity[]): Record<string, unknown>[] {
        return blogCategories.map(this.serialize);
    }
}