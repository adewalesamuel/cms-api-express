import PublicationEntity from "./entity";
import { IPublicationRepository, IPublicationService } from "./interfaces";
export default class PublicationService implements IPublicationService {
    private readonly repository;
    constructor(repository: IPublicationRepository);
    getAll(): Promise<PublicationEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PublicationEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<PublicationEntity>;
    save(validated: PublicationEntity): Promise<PublicationEntity>;
    update(id: number, validated: PublicationEntity): Promise<PublicationEntity>;
    delete(id: number): Promise<PublicationEntity>;
}
//# sourceMappingURL=service.d.ts.map