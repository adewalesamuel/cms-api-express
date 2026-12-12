import Role from "../../models/role";
import RoleEntity from "./entity";
import { IRoleFactory } from "./interfaces";
export default class RoleFactory implements IRoleFactory {
    constructor();
    entityToModel(role: RoleEntity): Role;
    modelToEntity(model: Role): RoleEntity;
}
//# sourceMappingURL=factory.d.ts.map