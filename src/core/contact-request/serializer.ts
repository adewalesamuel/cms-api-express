import ContactRequestEntity from "./entity";
import { IContactRequestSeriaizer } from "./interfaces";

export default class ContactRequestSerializer implements IContactRequestSeriaizer {
    constructor(){}

    serialize(contactRequest: ContactRequestEntity): Record<string, unknown> {
        return {
            id: contactRequest.id,
			last_name: contactRequest.last_name,
			first_name: contactRequest.first_name,
			email: contactRequest.email,
			phone: contactRequest.phone,
			subject: contactRequest.subject,
			message: contactRequest.message,
			status: contactRequest.status,
			
        };
    }

    serializeMany(contactRequests: ContactRequestEntity[]): Record<string, unknown>[] {
        return contactRequests.map(this.serialize);
    }
}