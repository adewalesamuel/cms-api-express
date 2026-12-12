import roleSchema from "../../schemas/role";
import RoleEntity from "./entity";
import { IRoleValidator } from "./interfaces";

export default class RoleValidator implements IRoleValidator {
    private readonly schema = roleSchema;

    constructor(){}

    validate(data: Record<string, unknown>, partial: boolean): RoleEntity {
        const validated = (
            partial ? 
            this.schema.partial().parse(data) : 
            this.schema.parse(data)
        );
        return new RoleEntity(
            null,
            validated.label ?? null,
			validated.permission_ids ?? null,
			validated.is_active ?? null,
			null,
            null,
            null
        );
    }
}