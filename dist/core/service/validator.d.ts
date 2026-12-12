import ServiceEntity from "./entity";
import { IServiceValidator } from "./interfaces";
export default class ServiceValidator implements IServiceValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): ServiceEntity;
}
//# sourceMappingURL=validator.d.ts.map