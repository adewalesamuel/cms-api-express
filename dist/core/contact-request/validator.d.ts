import ContactRequestEntity from "./entity";
import { IContactRequestValidator } from "./interfaces";
export default class ContactRequestValidator implements IContactRequestValidator {
    private readonly schema;
    constructor();
    validate(data: Record<string, unknown>, partial: boolean): ContactRequestEntity;
}
//# sourceMappingURL=validator.d.ts.map