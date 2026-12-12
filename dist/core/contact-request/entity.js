"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ContactRequestEntity {
    id;
    last_name;
    first_name;
    email;
    phone;
    subject;
    message;
    status;
    createdAt;
    updatedAt;
    deletedAt;
    constructor(id, last_name, first_name, email, phone, subject, message, status, createdAt, updatedAt, deletedAt) {
        this.id = id;
        this.last_name = last_name;
        this.first_name = first_name;
        this.email = email;
        this.phone = phone;
        this.subject = subject;
        this.message = message;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
    }
}
exports.default = ContactRequestEntity;
//# sourceMappingURL=entity.js.map