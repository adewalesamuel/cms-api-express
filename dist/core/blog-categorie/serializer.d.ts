import BlogCategorieEntity from "./entity";
import { IBlogCategorieSeriaizer } from "./interfaces";
export default class BlogCategorieSerializer implements IBlogCategorieSeriaizer {
    constructor();
    serialize(blogCategorie: BlogCategorieEntity): Record<string, unknown>;
    serializeMany(blogCategories: BlogCategorieEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map