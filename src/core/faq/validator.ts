import faqSchema from "../../schemas/faq";
import FaqEntity from "./entity";
import { IFaqValidator } from "./interfaces";

export default class FaqValidator implements IFaqValidator {
    private readonly schema = faqSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): FaqEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new FaqEntity(
            null,
            validated.question ?? null,
			validated.answer ?? null,
			validated.category ?? null,
			validated.sort_order ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}