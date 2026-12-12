import MenuEntity from "./entity";
import { IMenuValidator } from "./interfaces";
export default class MenuValidator implements IMenuValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): MenuEntity;
}
//# sourceMappingURL=validator.d.ts.map