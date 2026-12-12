import Role from "../../models/role";
import type RoleEntity from "./entity";
export interface IRoleFactory {
    entityToModel(user: RoleEntity): Role;
    modelToEntity(model: Role): RoleEntity;
}
export interface IRoleValidator {
    validate(data: Record<string, unknown>, partial: boolean): RoleEntity;
}
export interface IRoleSeriaizer {
    serialize(role: RoleEntity): Record<string, unknown>;
    serializeMany(roles: RoleEntity[]): Record<string, unknown>[];
}
export interface IRoleRepository {
    getAll(): Promise<RoleEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(RoleEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<RoleEntity | null>;
    save(role: RoleEntity): Promise<RoleEntity>;
    update(id: number, role: RoleEntity): Promise<RoleEntity>;
    delete(id: number): Promise<RoleEntity>;
}
export interface IRoleService {
    getAll(): Promise<RoleEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(RoleEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<RoleEntity>;
    save(validated: RoleEntity): Promise<RoleEntity>;
    update(id: number, validated: RoleEntity): Promise<RoleEntity>;
    delete(id: number): Promise<RoleEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map