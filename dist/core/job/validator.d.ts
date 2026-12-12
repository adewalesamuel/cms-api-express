import JobEntity from "./entity";
import { IJobValidator } from "./interfaces";
export default class JobValidator implements IJobValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): JobEntity;
}
//# sourceMappingURL=validator.d.ts.map