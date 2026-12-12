import RoleEntity from "./entity";
import { IRoleRepository, IRoleService } from "./interfaces";
export default class RoleService implements IRoleService {
    private readonly repository;
    constructor(repository: IRoleRepository);
    getAll(): Promise<RoleEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(RoleEntity[] | Record<string, any>)[]>;
    findById(id: number): Promise<RoleEntity>;
    save(validated: RoleEntity): Promise<RoleEntity>;
    update(id: number, validated: RoleEntity): Promise<RoleEntity>;
    delete(id: number): Promise<RoleEntity>;
}
//# sourceMappingURL=service.d.ts.map