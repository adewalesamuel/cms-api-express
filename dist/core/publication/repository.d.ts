import { IPublicationFactory, IPublicationRepository } from "./interfaces";
import PublicationEntity from "./entity";
export default class PublicationRepository implements IPublicationRepository {
    private readonly factory;
    constructor(factory: IPublicationFactory);
    getAll(): Promise<PublicationEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PublicationEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<PublicationEntity | null>;
    save(publication: PublicationEntity): Promise<PublicationEntity>;
    update(id: number, publication: PublicationEntity): Promise<PublicationEntity>;
    delete(id: number): Promise<PublicationEntity>;
}
//# sourceMappingURL=repository.d.ts.map