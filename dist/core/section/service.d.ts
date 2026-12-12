import SectionEntity from "./entity";
import { ISectionRepository, ISectionService } from "./interfaces";
export default class SectionService implements ISectionService {
    private readonly repository;
    constructor(repository: ISectionRepository);
    getAll(): Promise<SectionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(SectionEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<SectionEntity>;
    save(validated: SectionEntity): Promise<SectionEntity>;
    update(id: number, validated: SectionEntity): Promise<SectionEntity>;
    delete(id: number): Promise<SectionEntity>;
}
//# sourceMappingURL=service.d.ts.map