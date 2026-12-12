import PermissionEntity from "./entity";
import { IPermissionSeriaizer } from "./interfaces";

export default class PermissionSerializer implements IPermissionSeriaizer {
    constructor(){}

    serialize(permission: PermissionEntity): Record<string, unknown> {
        return {
            id: permission.id,
			label: permission.label,
			is_active: permission.is_active,
			
        };
    }

    serializeMany(permissions: PermissionEntity[]): Record<string, unknown>[] {
        return permissions.map(this.serialize);
    }
}