import { IRegionFactory, IRegionRepository } from "./interfaces";
import RegionEntity from "./entity";
export default class RegionRepository implements IRegionRepository {
    private readonly factory;
    constructor(factory: IRegionFactory);
    getAll(): Promise<RegionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(RegionEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<RegionEntity | null>;
    save(region: RegionEntity): Promise<RegionEntity>;
    update(id: number, region: RegionEntity): Promise<RegionEntity>;
    delete(id: number): Promise<RegionEntity>;
}
//# sourceMappingURL=repository.d.ts.map