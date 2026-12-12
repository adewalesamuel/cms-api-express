import PermissionEntity from "./entity";
import { IPermissionValidator } from "./interfaces";
export default class PermissionValidator implements IPermissionValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): PermissionEntity;
}
//# sourceMappingURL=validator.d.ts.map