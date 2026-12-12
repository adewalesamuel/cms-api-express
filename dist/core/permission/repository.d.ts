import { IPermissionFactory, IPermissionRepository } from "./interfaces";
import PermissionEntity from "./entity";
export default class PermissionRepository implements IPermissionRepository {
    private readonly factory;
    constructor(factory: IPermissionFactory);
    getAll(): Promise<PermissionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PermissionEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<PermissionEntity | null>;
    save(permission: PermissionEntity): Promise<PermissionEntity>;
    update(id: number, permission: PermissionEntity): Promise<PermissionEntity>;
    delete(id: number): Promise<PermissionEntity>;
}
//# sourceMappingURL=repository.d.ts.map