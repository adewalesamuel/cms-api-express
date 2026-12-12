import ContactRequest from "../../models/contact-request";
import type ContactRequestEntity from "./entity";
export interface IContactRequestFactory {
    entityToModel(user: ContactRequestEntity): ContactRequest;
    modelToEntity(model: ContactRequest): ContactRequestEntity;
}
export interface IContactRequestValidator {
    validate(data: Record<string, unknown>, partial: boolean): ContactRequestEntity;
}
export interface IContactRequestSeriaizer {
    serialize(contactRequest: ContactRequestEntity): Record<string, unknown>;
    serializeMany(contactRequests: ContactRequestEntity[]): Record<string, unknown>[];
}
export interface IContactRequestRepository {
    getAll(): Promise<ContactRequestEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ContactRequestEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<ContactRequestEntity | null>;
    save(contactRequest: ContactRequestEntity): Promise<ContactRequestEntity>;
    update(id: number, contactRequest: ContactRequestEntity): Promise<ContactRequestEntity>;
    delete(id: number): Promise<ContactRequestEntity>;
}
export interface IContactRequestService {
    getAll(): Promise<ContactRequestEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ContactRequestEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<ContactRequestEntity>;
    save(validated: ContactRequestEntity): Promise<ContactRequestEntity>;
    update(id: number, validated: ContactRequestEntity): Promise<ContactRequestEntity>;
    delete(id: number): Promise<ContactRequestEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map