import RoleEntity from "./entity";
import { IRoleSeriaizer } from "./interfaces";
export default class RoleSerializer implements IRoleSeriaizer {
    constructor();
    serialize(role: RoleEntity): Record<string, unknown>;
    serializeMany(roles: RoleEntity[]): Record<string, unknown>[];
}
//# sourceMappingURL=serializer.d.ts.map