import layoutBindingSchema from "../../schemas/layout-binding";
import LayoutBindingEntity from "./entity";
import { ILayoutBindingValidator } from "./interfaces";

export default class LayoutBindingValidator implements ILayoutBindingValidator {
    private readonly schema = layoutBindingSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): LayoutBindingEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new LayoutBindingEntity(
            null,
            validated.layout_type ?? null,
			validated.page_id ?? null,
			validated.section_ids ?? null,
			null,
            null,
            null
        );
    }
}