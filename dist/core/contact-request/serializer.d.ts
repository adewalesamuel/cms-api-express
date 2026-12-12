import ContactRequestEntity from "./entity";
import { IContactRequestSeriaizer } from "./interfaces";
export default class ContactRequestSerializer implements IContactRequestSeriaizer {
    constructor();
    serialize(contactRequest: ContactRequestEntity): Record<string, unknown>;
    serializeMany(contactRequests: ContactRequestEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map