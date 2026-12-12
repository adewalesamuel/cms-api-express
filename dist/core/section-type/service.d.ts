import SectionTypeEntity from "./entity";
import { ISectionTypeRepository, ISectionTypeService } from "./interfaces";
export default class SectionTypeService implements ISectionTypeService {
    private readonly repository;
    constructor(repository: ISectionTypeRepository);
    getAll(): Promise<SectionTypeEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(SectionTypeEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<SectionTypeEntity>;
    save(validated: SectionTypeEntity): Promise<SectionTypeEntity>;
    update(id: number, validated: SectionTypeEntity): Promise<SectionTypeEntity>;
    delete(id: number): Promise<SectionTypeEntity>;
}
//# sourceMappingURL=service.d.ts.map