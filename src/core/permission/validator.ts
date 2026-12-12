import permissionSchema from "../../schemas/permission";
import PermissionEntity from "./entity";
import { IPermissionValidator } from "./interfaces";

export default class PermissionValidator implements IPermissionValidator {
    private readonly schema = permissionSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): PermissionEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new PermissionEntity(
            null,
            validated.label ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}