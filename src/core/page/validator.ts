import pageSchema from "../../schemas/page";
import PageEntity from "./entity";
import { IPageValidator } from "./interfaces";

export default class PageValidator implements IPageValidator {
    private readonly schema = pageSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): PageEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new PageEntity(
            null,
            validated.title ?? null,
			validated.slug ?? null,
			validated.meta_title ?? null,
			validated.meta_description ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}