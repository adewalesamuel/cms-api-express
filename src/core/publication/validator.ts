import publicationSchema from "../../schemas/publication";
import PublicationEntity from "./entity";
import { IPublicationValidator } from "./interfaces";

export default class PublicationValidator implements IPublicationValidator {
    private readonly schema = publicationSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): PublicationEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new PublicationEntity(
            null,
            validated.image_url ?? null,
			validated.title ?? null,
			validated.description ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}