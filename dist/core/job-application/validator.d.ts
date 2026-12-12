import JobApplicationEntity from "./entity";
import { IJobApplicationValidator } from "./interfaces";
export default class JobApplicationValidator implements IJobApplicationValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): JobApplicationEntity;
}
//# sourceMappingURL=validator.d.ts.map