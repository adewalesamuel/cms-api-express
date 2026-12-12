import RegionEntity from "./entity";
import { IRegionRepository, IRegionService } from "./interfaces";
export default class RegionService implements IRegionService {
    private readonly repository;
    constructor(repository: IRegionRepository);
    getAll(): Promise<RegionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(RegionEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<RegionEntity>;
    save(validated: RegionEntity): Promise<RegionEntity>;
    update(id: number, validated: RegionEntity): Promise<RegionEntity>;
    delete(id: number): Promise<RegionEntity>;
}
//# sourceMappingURL=service.d.ts.map