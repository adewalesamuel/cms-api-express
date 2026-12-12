import RoleEntity from "./entity";
import { IRoleSeriaizer } from "./interfaces";

export default class RoleSerializer implements IRoleSeriaizer {
    constructor(){}

    serialize(role: RoleEntity): Record<string, unknown> {
        return {
            id: role.id,
			label: role.label,
			permission_ids: role.permission_ids,
			is_active: role.is_active,
			
        };
    }

    serializeMany(roles: RoleEntity[]): Record<string, unknown>[] {
        return roles.map(this.serialize);
    }
}