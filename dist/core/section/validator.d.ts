import SectionEntity from "./entity";
import { ISectionValidator } from "./interfaces";
export default class SectionValidator implements ISectionValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): SectionEntity;
}
//# sourceMappingURL=validator.d.ts.map