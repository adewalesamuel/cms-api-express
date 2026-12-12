import SectionType from "../../models/section-type";
import type SectionTypeEntity from "./entity";
export interface ISectionTypeFactory {
    entityToModel(user: SectionTypeEntity): SectionType;
    modelToEntity(model: SectionType): SectionTypeEntity;
}
export interface ISectionTypeValidator {
    validate(data: Record<string, unknown>, partial: boolean): SectionTypeEntity;
}
export interface ISectionTypeSeriaizer {
    serialize(sectionType: SectionTypeEntity): Record<string, unknown>;
    serializeMany(sectionTypes: SectionTypeEntity[]): Record<string, unknown>[];
}
export interface ISectionTypeRepository {
    getAll(): Promise<SectionTypeEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(SectionTypeEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<SectionTypeEntity | null>;
    save(sectionType: SectionTypeEntity): Promise<SectionTypeEntity>;
    update(id: number, sectionType: SectionTypeEntity): Promise<SectionTypeEntity>;
    delete(id: number): Promise<SectionTypeEntity>;
}
export interface ISectionTypeService {
    getAll(): Promise<SectionTypeEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(SectionTypeEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<SectionTypeEntity>;
    save(validated: SectionTypeEntity): Promise<SectionTypeEntity>;
    update(id: number, validated: SectionTypeEntity): Promise<SectionTypeEntity>;
    delete(id: number): Promise<SectionTypeEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map