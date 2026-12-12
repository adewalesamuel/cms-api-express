import sectionTypeSchema from "../../schemas/section-type";
import SectionTypeEntity from "./entity";
import { ISectionTypeValidator } from "./interfaces";

export default class SectionTypeValidator implements ISectionTypeValidator {
    private readonly schema = sectionTypeSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): SectionTypeEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new SectionTypeEntity(
            null,
            validated.label ?? null,
			validated.code ?? null,
			validated.description ?? null,
			validated.allows_file_upload ?? null,
			validated.upload_profile ?? null,
			validated.sort_order ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}