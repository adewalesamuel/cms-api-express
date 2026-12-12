import LayoutBindingEntity from "./entity";
import { ILayoutBindingValidator } from "./interfaces";
export default class LayoutBindingValidator implements ILayoutBindingValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): LayoutBindingEntity;
}
//# sourceMappingURL=validator.d.ts.map