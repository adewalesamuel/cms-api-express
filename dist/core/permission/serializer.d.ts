import PermissionEntity from "./entity";
import { IPermissionSeriaizer } from "./interfaces";
export default class PermissionSerializer implements IPermissionSeriaizer {
    constructor();
    serialize(permission: PermissionEntity): Record<string, unknown>;
    serializeMany(permissions: PermissionEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map