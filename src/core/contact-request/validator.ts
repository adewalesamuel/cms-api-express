import contactRequestSchema from "../../schemas/contact-request";
import ContactRequestEntity from "./entity";
import { IContactRequestValidator } from "./interfaces";

export default class ContactRequestValidator implements IContactRequestValidator {
    private readonly schema = contactRequestSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): ContactRequestEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new ContactRequestEntity(
            null,
            validated.last_name ?? null,
			validated.first_name ?? null,
			validated.email ?? null,
			validated.phone ?? null,
			validated.subject ?? null,
			validated.message ?? null,
			validated.status ?? null,
			null,
            null,
            null
        );
    }
}