import JobOfferEntity from "./entity";
import { IJobOfferValidator } from "./interfaces";
export default class JobOfferValidator implements IJobOfferValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): JobOfferEntity;
}
//# sourceMappingURL=validator.d.ts.map