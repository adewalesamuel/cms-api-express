import Permission from "../../models/permission";
import type PermissionEntity from "./entity";
export interface IPermissionFactory {
    entityToModel(user: PermissionEntity): Permission;
    modelToEntity(model: Permission): PermissionEntity;
}
export interface IPermissionValidator {
    validate(data: Record<string, unknown>, partial: boolean): PermissionEntity;
}
export interface IPermissionSeriaizer {
    serialize(permission: PermissionEntity): Record<string, unknown>;
    serializeMany(permissions: PermissionEntity[]): Record<string, unknown>[];
}
export interface IPermissionRepository {
    getAll(): Promise<PermissionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PermissionEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<PermissionEntity | null>;
    save(permission: PermissionEntity): Promise<PermissionEntity>;
    update(id: number, permission: PermissionEntity): Promise<PermissionEntity>;
    delete(id: number): Promise<PermissionEntity>;
}
export interface IPermissionService {
    getAll(): Promise<PermissionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PermissionEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<PermissionEntity>;
    save(validated: PermissionEntity): Promise<PermissionEntity>;
    update(id: number, validated: PermissionEntity): Promise<PermissionEntity>;
    delete(id: number): Promise<PermissionEntity>;
}
//# sourceMappingURL=interfaces.d.ts.map