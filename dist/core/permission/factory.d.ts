import Permission from "../../models/permission";
import PermissionEntity from "./entity";
import { IPermissionFactory } from "./interfaces";
export default class PermissionFactory implements IPermissionFactory {
    constructor();
    entityToModel(permission: PermissionEntity): Permission;
    modelToEntity(model: Permission): PermissionEntity;
}
//# sourceMappingURL=factory.d.ts.map