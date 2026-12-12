import ContactRequestEntity from "./entity";
import { IContactRequestRepository, IContactRequestService } from "./interfaces";
export default class ContactRequestService implements IContactRequestService {
    private readonly repository;
    constructor(repository: IContactRequestRepository);
    getAll(): Promise<ContactRequestEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(ContactRequestEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<ContactRequestEntity>;
    save(validated: ContactRequestEntity): Promise<ContactRequestEntity>;
    update(id: number, validated: ContactRequestEntity): Promise<ContactRequestEntity>;
    delete(id: number): Promise<ContactRequestEntity>;
}
//# sourceMappingURL=service.d.ts.map