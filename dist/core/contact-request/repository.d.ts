import { IContactRequestFactory, IContactRequestRepository } from "./interfaces";
import ContactRequestEntity from "./entity";
export default class ContactRequestRepository implements IContactRequestRepository {
    private readonly factory;
    constructor(factory: IContactRequestFactory);
    getAll(): Promise<ContactRequestEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ContactRequestEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<ContactRequestEntity | null>;
    save(contactRequest: ContactRequestEntity): Promise<ContactRequestEntity>;
    update(id: number, contactRequest: ContactRequestEntity): Promise<ContactRequestEntity>;
    delete(id: number): Promise<ContactRequestEntity>;
}
//# sourceMappingURL=repository.d.ts.map