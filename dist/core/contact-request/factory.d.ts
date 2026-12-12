import ContactRequest from "../../models/contact-request";
import ContactRequestEntity from "./entity";
import { IContactRequestFactory } from "./interfaces";
export default class ContactRequestFactory implements IContactRequestFactory {
    constructor();
    entityToModel(contactRequest: ContactRequestEntity): ContactRequest;
    modelToEntity(model: ContactRequest): ContactRequestEntity;
}
//# sourceMappingURL=factory.d.ts.map