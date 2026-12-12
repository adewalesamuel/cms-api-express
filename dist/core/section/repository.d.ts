import { ISectionFactory, ISectionRepository } from "./interfaces";
import SectionEntity from "./entity";
export default class SectionRepository implements ISectionRepository {
    private readonly factory;
    constructor(factory: ISectionFactory);
    getAll(): Promise<SectionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(SectionEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<SectionEntity | null>;
    save(section: SectionEntity): Promise<SectionEntity>;
    update(id: number, section: SectionEntity): Promise<SectionEntity>;
    delete(id: number): Promise<SectionEntity>;
}
//# sourceMappingURL=repository.d.ts.map