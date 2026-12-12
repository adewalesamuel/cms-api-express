import FaqEntity from "./entity";
import { IFaqValidator } from "./interfaces";
export default class FaqValidator implements IFaqValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): FaqEntity;
}
//# sourceMappingURL=validator.d.ts.map