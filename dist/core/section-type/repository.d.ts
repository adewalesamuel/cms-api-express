import { ISectionTypeFactory, ISectionTypeRepository } from "./interfaces";
import SectionTypeEntity from "./entity";
export default class SectionTypeRepository implements ISectionTypeRepository {
    private readonly factory;
    constructor(factory: ISectionTypeFactory);
    getAll(): Promise<SectionTypeEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(SectionTypeEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<SectionTypeEntity | null>;
    save(sectionType: SectionTypeEntity): Promise<SectionTypeEntity>;
    update(id: number, sectionType: SectionTypeEntity): Promise<SectionTypeEntity>;
    delete(id: number): Promise<SectionTypeEntity>;
}
//# sourceMappingURL=repository.d.ts.map