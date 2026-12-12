import { IRoleFactory, IRoleRepository } from "./interfaces";
import RoleEntity from "./entity";
export default class RoleRepository implements IRoleRepository {
    private readonly factory;
    constructor(factory: IRoleFactory);
    getAll(): Promise<RoleEntity[]>;
    getPaginated(page: number, pageSize: number): Promise<(RoleEntity[] | Record<string, any>)[]>;
    getById(id: number): Promise<RoleEntity | null>;
    save(role: RoleEntity): Promise<RoleEntity>;
    update(id: number, role: RoleEntity): Promise<RoleEntity>;
    delete(id: number): Promise<RoleEntity>;
}
//# sourceMappingURL=repository.d.ts.map