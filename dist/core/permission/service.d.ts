import PermissionEntity from "./entity";
import { IPermissionRepository, IPermissionService } from "./interfaces";
export default class PermissionService implements IPermissionService {
    private readonly repository;
    constructor(repository: IPermissionRepository);
    getAll(): Promise<PermissionEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(PermissionEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<PermissionEntity>;
    save(validated: PermissionEntity): Promise<PermissionEntity>;
    update(id: number, validated: PermissionEntity): Promise<PermissionEntity>;
    delete(id: number): Promise<PermissionEntity>;
}
//# sourceMappingURL=service.d.ts.map