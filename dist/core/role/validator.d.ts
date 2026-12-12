import RoleEntity from "./entity";
import { IRoleValidator } from "./interfaces";
export default class RoleValidator implements IRoleValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): RoleEntity;
}
//# sourceMappingURL=validator.d.ts.map