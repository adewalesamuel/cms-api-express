import MenuItemEntity from "./entity";
import { IMenuItemValidator } from "./interfaces";
export default class MenuItemValidator implements IMenuItemValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): MenuItemEntity;
}
//# sourceMappingURL=validator.d.ts.map