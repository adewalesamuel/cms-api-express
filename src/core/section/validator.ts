import sectionSchema from "../../schemas/section";
import SectionEntity from "./entity";
import { ISectionValidator } from "./interfaces";

export default class SectionValidator implements ISectionValidator {
    private readonly schema = sectionSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): SectionEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new SectionEntity(
            null,
            validated.page_id ?? null,
			validated.section_type ?? null,
			validated.component ?? null,
			validated.title ?? null,
			validated.href ?? null,
			validated.content ?? null,
			validated.sort_order ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}