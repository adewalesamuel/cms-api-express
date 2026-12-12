import Section from "../../models/section";
import type SectionEntity from "./entity";
export interface ISectionFactory {
    entityToModel(user: SectionEntity): Section;
    modelToEntity(model: Section): SectionEntity;
}
export interface ISectionValidator {
    validate(data: Record<string, unknown>, partial: boolean): SectionEntity;
}
export interface ISectionSeriaizer {
    serialize(section: SectionEntity): Record<string, unknown>;
    serializeMany(sections: SectionEntity[]): Record<string, unknown>[];
}
export interface ISectionRepository {
    getAll(): Promise<SectionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(SectionEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<SectionEntity | null>;
    save(section: SectionEntity): Promise<SectionEntity>;
    update(id: number, section: SectionEntity): Promise<SectionEntity>;
    delete(id: number): Promise<SectionEntity>;
}
export interface ISectionService {
    getAll(): Promise<SectionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(SectionEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<SectionEntity>;
    save(validated: SectionEntity): Promise<SectionEntity>;
    update(id: number, validated: SectionEntity): Promise<SectionEntity>;
    delete(id: number): Promise<SectionEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map