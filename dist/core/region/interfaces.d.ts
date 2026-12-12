import Region from "../../models/region";
import type RegionEntity from "./entity";
export interface IRegionFactory {
    entityToModel(user: RegionEntity): Region;
    modelToEntity(model: Region): RegionEntity;
}
export interface IRegionValidator {
    validate(data: Record<string, unknown>, partial: boolean): RegionEntity;
}
export interface IRegionSeriaizer {
    serialize(region: RegionEntity): Record<string, unknown>;
    serializeMany(regions: RegionEntity[]): Record<string, unknown>[];
}
export interface IRegionRepository {
    getAll(): Promise<RegionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(RegionEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<RegionEntity | null>;
    save(region: RegionEntity): Promise<RegionEntity>;
    update(id: number, region: RegionEntity): Promise<RegionEntity>;
    delete(id: number): Promise<RegionEntity>;
}
export interface IRegionService {
    getAll(): Promise<RegionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(RegionEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<RegionEntity>;
    save(validated: RegionEntity): Promise<RegionEntity>;
    update(id: number, validated: RegionEntity): Promise<RegionEntity>;
    delete(id: number): Promise<RegionEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map