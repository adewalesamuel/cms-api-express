"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const contact_request_1 = __importDefault(require("../../models/contact-request"));
const entity_1 = __importDefault(require("./entity"));
class ContactRequestFactory {
    constructor() { }
    entityToModel(contactRequest) {
        return contact_request_1.default.build({
            id: contactRequest.id,
            last_name: contactRequest.last_name,
            first_name: contactRequest.first_name,
            email: contactRequest.email,
            phone: contactRequest.phone,
            subject: contactRequest.subject,
            message: contactRequest.message,
            status: contactRequest.status,
            createdAt: contactRequest.createdAt,
            updatedAt: contactRequest.updatedAt,
            deletedAt: contactRequest.deletedAt,
        });
    }
    modelToEntity(model) {
        return new entity_1.default(model.getDataValue('id') || null, model.getDataValue('last_name') || null, model.getDataValue('first_name') || null, model.getDataValue('email') || null, model.getDataValue('phone') || null, model.getDataValue('subject') || null, model.getDataValue('message') || null, model.getDataValue('status') || null, model.getDataValue('createdAt') || null, model.getDataValue('updatedAt') || null, model.getDataValue('deletedAt') || null);
    }
}
exports.default = ContactRequestFactory;
//# sourceMappingURL=factory.js.map