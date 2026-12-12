import Agencie from "../../models/agencie";
import type AgencieEntity from "./entity";
export interface IAgencieFactory {
    entityToModel(user: AgencieEntity): Agencie;
    modelToEntity(model: Agencie): AgencieEntity;
}
export interface IAgencieValidator {
    validate(data: Record<string, unknown>, partial: boolean): AgencieEntity;
}
export interface IAgencieSeriaizer {
    serialize(agencie: AgencieEntity): Record<string, unknown>;
    serializeMany(agencies: AgencieEntity[]): Record<string, unknown>[];
}
export interface IAgencieRepository {
    getAll(): Promise<AgencieEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(AgencieEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<AgencieEntity | null>;
    save(agencie: AgencieEntity): Promise<AgencieEntity>;
    update(id: number, agencie: AgencieEntity): Promise<AgencieEntity>;
    delete(id: number): Promise<AgencieEntity>;
}
export interface IAgencieService {
    getAll(): Promise<AgencieEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(AgencieEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<AgencieEntity>;
    save(validated: AgencieEntity): Promise<AgencieEntity>;
    update(id: number, validated: AgencieEntity): Promise<AgencieEntity>;
    delete(id: number): Promise<AgencieEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map