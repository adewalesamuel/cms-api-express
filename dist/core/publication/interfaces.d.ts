import Publication from "../../models/publication";
import type PublicationEntity from "./entity";
export interface IPublicationFactory {
    entityToModel(user: PublicationEntity): Publication;
    modelToEntity(model: Publication): PublicationEntity;
}
export interface IPublicationValidator {
    validate(data: Record<string, unknown>, partial: boolean): PublicationEntity;
}
export interface IPublicationSeriaizer {
    serialize(publication: PublicationEntity): Record<string, unknown>;
    serializeMany(publications: PublicationEntity[]): Record<string, unknown>[];
}
export interface IPublicationRepository {
    getAll(): Promise<PublicationEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PublicationEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<PublicationEntity | null>;
    save(publication: PublicationEntity): Promise<PublicationEntity>;
    update(id: number, publication: PublicationEntity): Promise<PublicationEntity>;
    delete(id: number): Promise<PublicationEntity>;
}
export interface IPublicationService {
    getAll(): Promise<PublicationEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PublicationEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<PublicationEntity>;
    save(validated: PublicationEntity): Promise<PublicationEntity>;
    update(id: number, validated: PublicationEntity): Promise<PublicationEntity>;
    delete(id: number): Promise<PublicationEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map