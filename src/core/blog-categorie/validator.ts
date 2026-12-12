import blogCategorieSchema from "../../schemas/blog-categorie";
import BlogCategorieEntity from "./entity";
import { IBlogCategorieValidator } from "./interfaces";

export default class BlogCategorieValidator implements IBlogCategorieValidator {
    private readonly schema = blogCategorieSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): BlogCategorieEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new BlogCategorieEntity(
            null,
            validated.slug ?? null,
			validated.label ?? null,
			validated.description ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}