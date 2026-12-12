"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ContactRequestSerializer {
    constructor() { }
    serialize(contactRequest) {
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
    serializeMany(contactRequests) {
        return contactRequests.map(this.serialize);
    }
}
exports.default = ContactRequestSerializer;
//# sourceMappingURL=serializer.js.map