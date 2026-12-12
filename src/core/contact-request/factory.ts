import ContactRequest from "../../models/contact-request";
import ContactRequestEntity from "./entity";
import { IContactRequestFactory } from "./interfaces";

export default class ContactRequestFactory implements IContactRequestFactory {

    constructor(){}
    
    entityToModel(contactRequest: ContactRequestEntity): ContactRequest {
        return ContactRequest.build(
            {
                id: contactRequest.id,
               	last_name:contactRequest.last_name,
				first_name:contactRequest.first_name,
				email:contactRequest.email,
				phone:contactRequest.phone,
				subject:contactRequest.subject,
				message:contactRequest.message,
				status:contactRequest.status,
				createdAt: contactRequest.createdAt,
                updatedAt: contactRequest.updatedAt,
                deletedAt: contactRequest.deletedAt,

            }
        )
    }

    modelToEntity(model: ContactRequest): ContactRequestEntity {
        return new ContactRequestEntity(
            model.getDataValue('id') || null,
            model.getDataValue('last_name') || null,
			model.getDataValue('first_name') || null,
			model.getDataValue('email') || null,
			model.getDataValue('phone') || null,
			model.getDataValue('subject') || null,
			model.getDataValue('message') || null,
			model.getDataValue('status') || null,
			model.getDataValue('createdAt') || null,
            model.getDataValue('updatedAt') || null,
            model.getDataValue('deletedAt') || null,
        )
    }
}