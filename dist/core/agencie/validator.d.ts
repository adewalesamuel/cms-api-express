import AgencieEntity from "./entity";
import { IAgencieValidator } from "./interfaces";
export default class AgencieValidator implements IAgencieValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): AgencieEntity;
}
//# sourceMappingURL=validator.d.ts.map